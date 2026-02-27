const express = require('express');
const fs = require('fs');
const path = require('path');

const server = express();
const dbPath = path.join(__dirname, 'db.json');

// Read database function (read-only)
const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Check if we're in a serverless environment (Vercel)
const isServerless = process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME;

// In-memory storage for mutable data (required for Vercel serverless)
const inMemoryUsers = {};
const carts = {};
const recoveryCodes = {};
const orders = [];

server.use(express.json());
server.use(express.urlencoded({ extended: true }));

// Custom routes for authentication
server.post('/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({
      error: { code: 'MISSING_FIELDS', message: 'Email, password, and name are required' }
    });
  }
  
  const db = readDB();
  const existingUser = db.users.find(u => u.email === email) || inMemoryUsers[email];
  
  if (existingUser) {
    return res.status(400).json({
      error: { code: 'USER_EXISTS', message: 'Email already registered' }
    });
  }

  const newUser = {
    id: `u_${Date.now()}`,
    email,
    password,
    name
  };

  // Store in memory (works on Vercel serverless)
  inMemoryUsers[email] = newUser;

  return res.status(201).json({
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
    accessToken: `mock_token_${newUser.id}_${Date.now()}`
  });
});

server.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      error: { code: 'MISSING_FIELDS', message: 'Email and password are required' }
    });
  }
  
  const db = readDB();
  // Check both db.json users and in-memory users
  let user = db.users.find(u => u.email === email && u.password === password);
  
  if (!user && inMemoryUsers[email]) {
    const memUser = inMemoryUsers[email];
    if (memUser.password === password) {
      user = memUser;
    }
  }

  if (!user) {
    return res.status(401).json({
      error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' }
    });
  }

  return res.status(200).json({
    user: { id: user.id, name: user.name, email: user.email },
    accessToken: `mock_token_${user.id}_${Date.now()}`
  });
});

// In-memory storage already declared above

server.get('/cart', (req, res) => {
  const userId = req.headers.authorization?.replace('Bearer ', '').split('_')[2];
  const cart = carts[userId] || { items: [], subtotal: 0, tax: 0, total: 0 };

  res.json(cart);
});

server.post('/cart/items', (req, res) => {
  const userId = req.headers.authorization?.replace('Bearer ', '').split('_')[2];
  const { productId, qty } = req.body;
  
  if (!carts[userId]) {
    carts[userId] = { items: [], subtotal: 0, tax: 0, total: 0 };
  }

  const db = readDB();
  const product = db.products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Product not found' }
    });
  }

  const existingItem = carts[userId].items.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    carts[userId].items.push({
      productId,
      title: product.title,
      thumbnail: product.thumbnail,
      price: product.price,
      qty
    });
  }

  // Calculate totals
  carts[userId].subtotal = carts[userId].items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  carts[userId].tax = carts[userId].subtotal * 0.09; // 9% tax
  carts[userId].total = carts[userId].subtotal + carts[userId].tax;

  res.status(201).json(carts[userId]);
});

server.patch('/cart/items/:productId', (req, res) => {
  const userId = req.headers.authorization?.replace('Bearer ', '').split('_')[2];
  const { productId } = req.params;
  const { qty } = req.body;

  if (!carts[userId]) {
    return res.status(404).json({
      error: { code: 'CART_NOT_FOUND', message: 'Cart not found' }
    });
  }

  const item = carts[userId].items.find(item => item.productId === productId);
  
  if (!item) {
    return res.status(404).json({
      error: { code: 'ITEM_NOT_FOUND', message: 'Item not found in cart' }
    });
  }

  item.qty = qty;

  // Recalculate totals
  carts[userId].subtotal = carts[userId].items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  carts[userId].tax = carts[userId].subtotal * 0.09;
  carts[userId].total = carts[userId].subtotal + carts[userId].tax;

  res.json(carts[userId]);
});

server.delete('/cart/items/:productId', (req, res) => {
  const userId = req.headers.authorization?.replace('Bearer ', '').split('_')[2];
  const { productId } = req.params;

  if (!carts[userId]) {
    return res.status(404).json({
      error: { code: 'CART_NOT_FOUND', message: 'Cart not found' }
    });
  }

  carts[userId].items = carts[userId].items.filter(item => item.productId !== productId);

  // Recalculate totals
  carts[userId].subtotal = carts[userId].items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  carts[userId].tax = carts[userId].subtotal * 0.09;
  carts[userId].total = carts[userId].subtotal + carts[userId].tax;

  res.status(204).end();
});

// Custom route for checkout
server.post('/checkout', (req, res) => {
  const userId = req.headers.authorization?.replace('Bearer ', '').split('_')[2];
  const { address, payment } = req.body;

  if (!carts[userId] || carts[userId].items.length === 0) {
    return res.status(400).json({
      error: { code: 'EMPTY_CART', message: 'Cart is empty' }
    });
  }

  const order = {
    id: `ord_${Date.now()}`,
    userId,
    status: 'processing',
    amount: carts[userId].total,
    createdAt: new Date().toISOString(),
    shippingAddress: address,
    paymentMethod: payment.method,
    items: carts[userId].items
  };

  // Store in memory (works on Vercel serverless)
  orders.push(order);

  // Clear cart
  carts[userId] = { items: [], subtotal: 0, tax: 0, total: 0 };

  res.status(201).json({
    orderId: order.id,
    status: order.status,
    amount: order.amount,
    createdAt: order.createdAt
  });
});

// Password Recovery API
server.post('/api/password-recovery/generate', (req, res) => {
  try {
    const { email, method } = req.body;
    
    if (!email || !method) {
      return res.status(400).json({
        error: { code: 'MISSING_FIELDS', message: 'Email and method are required' }
      });
    }

    const db = readDB();
    const user = db.users.find(u => u.email === email);

    if (!user) {
      return res.status(404).json({
        error: { code: 'USER_NOT_FOUND', message: 'User not found' }
      });
    }

    // Generate 4-digit recovery code
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    
    // Store recovery code with expiration (10 minutes)
    const expiresAt = Date.now() + 10 * 60 * 1000;
    recoveryCodes[email] = {
      code,
      method,
      expiresAt,
      attempts: 0
    };

    // In a real app, send code via SMS or email here
    console.log(`Recovery code for ${email} via ${method}: ${code}`);

    res.status(200).json({
      success: true,
      message: `Recovery code sent via ${method}`,
      // For testing purposes, include the code (remove in production)
      code: process.env.NODE_ENV === 'development' ? code : code
  });
  } catch (error) {
    console.error('Password recovery generate error:', error);
    res.status(500).json({
      error: { code: 'SERVER_ERROR', message: 'An error occurred while generating recovery code' }
    });
  }
});

server.post('/api/password-recovery/validate', (req, res) => {
  try {
  const { email, code } = req.body;
  
  if (!email || !code) {
    return res.status(400).json({
      error: { code: 'MISSING_FIELDS', message: 'Email and code are required' }
    });
  }

  const recoveryData = recoveryCodes[email];

  if (!recoveryData) {
    return res.status(404).json({
      error: { code: 'NO_RECOVERY_REQUEST', message: 'No recovery request found' }
    });
  }

  // Check expiration
  if (Date.now() > recoveryData.expiresAt) {
    delete recoveryCodes[email];
    return res.status(400).json({
      error: { code: 'CODE_EXPIRED', message: 'Recovery code has expired' }
    });
  }

  // Check attempts
  if (recoveryData.attempts >= 3) {
    return res.status(429).json({
      error: { code: 'MAX_ATTEMPTS', message: 'Maximum attempts reached' }
    });
  }

  // Validate code
  if (recoveryData.code !== code) {
    recoveryData.attempts++;
    return res.status(400).json({
      error: { code: 'INVALID_CODE', message: 'Invalid recovery code' },
      attemptsRemaining: 3 - recoveryData.attempts
    });
  }

  // Code is valid, clean up
  delete recoveryCodes[email];

  res.status(200).json({
    success: true,
    message: 'Recovery code validated successfully'
  });
  } catch (error) {
    console.error('Password recovery validate error:', error);
    res.status(500).json({
      error: { code: 'SERVER_ERROR', message: 'An error occurred while validating recovery code' }
    });
  }
});

server.post('/api/password-recovery/reset', (req, res) => {
  try {
    const { email, newPassword } = req.body;
    
    if (!email || !newPassword) {
      return res.status(400).json({
        error: { code: 'MISSING_FIELDS', message: 'Email and new password are required' }
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        error: { code: 'INVALID_PASSWORD', message: 'Password must be at least 6 characters' }
      });
    }

    const db = readDB();
    const user = db.users.find(u => u.email === email);
    const memUser = inMemoryUsers[email];

    if (!user && !memUser) {
      return res.status(404).json({
        error: { code: 'USER_NOT_FOUND', message: 'User not found' }
      });
    }

    // Update password in memory (Vercel serverless compatible)
    if (memUser) {
      memUser.password = newPassword;
    } else if (user) {
      // If user is from db.json, create an in-memory copy with updated password
      inMemoryUsers[email] = {
        ...user,
        password: newPassword
      };
    }

    res.status(200).json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({
      error: { 
        code: 'SERVER_ERROR', 
        message: 'An error occurred while resetting password'
      }
    });
  }
});

// GET routes for products, users, orders, categories
server.get('/products', (req, res) => {
  const db = readDB();
  res.json(db.products);
});

server.get('/products/:id', (req, res) => {
  const db = readDB();
  const product = db.products.find(p => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

server.get('/users', (req, res) => {
  const db = readDB();
  res.json(db.users.map(u => ({ id: u.id, name: u.name, email: u.email })));
});

server.get('/orders', (req, res) => {
  const db = readDB();
  // Combine db.json orders with in-memory orders
  const allOrders = [...db.orders, ...orders];
  res.json(allOrders);
});

server.get('/orders/:id', (req, res) => {
  const db = readDB();
  // Check both db.json and in-memory orders
  let order = db.orders.find(o => o.id === req.params.id);
  if (!order) {
    order = orders.find(o => o.id === req.params.id);
  }
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

server.get('/categories', (req, res) => {
  const db = readDB();
  res.json(db.categories);
});

const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Android emulator can access it at http://10.0.2.2:${PORT}`);
});
