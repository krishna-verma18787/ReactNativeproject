import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {useCartStore} from '../stores/cartStore';
import {useOrdersStore} from '../stores/ordersStore';
import {TextInput} from '../components/TextInput';
import {Button} from '../components/Button';
import {theme} from '../theme';

export const CheckoutScreen: React.FC<{navigation: any}> = ({navigation}) => {
  const {cart, clearCart} = useCartStore();
  const {placeOrder, loading} = useOrdersStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Card'>('COD');

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    address?: string;
    city?: string;
    postalCode?: string;
  }>({});

  const validateForm = () => {
    const newErrors: any = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[+]?[\d\s-()]+$/.test(phone)) {
      newErrors.phone = 'Invalid phone number';
    }

    if (!address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!postalCode.trim()) {
      newErrors.postalCode = 'Postal code is required';
    } else if (!/^\d{6}$/.test(postalCode)) {
      newErrors.postalCode = 'Invalid postal code (6 digits required)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const addressData = {
        name,
        phone,
        line1: address,
        city,
        postalCode,
        country: 'IN',
      };

      const orderId = await placeOrder(addressData, paymentMethod);
      clearCart();

      navigation.reset({
        index: 0,
        routes: [
          {name: 'MainTabs'},
          {
            name: 'OrderSuccess',
            params: {orderId, amount: cart.total},
          },
        ],
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to place order. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background.primary} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Address</Text>

          <TextInput
            label="Full Name"
            value={name}
            onChangeText={text => {
              setName(text);
              setErrors({...errors, name: undefined});
            }}
            placeholder="Enter your full name"
            error={errors.name}
          />

          <TextInput
            label="Phone"
            value={phone}
            onChangeText={text => {
              setPhone(text);
              setErrors({...errors, phone: undefined});
            }}
            placeholder="+91 9898989898"
            keyboardType="phone-pad"
            error={errors.phone}
          />

          <TextInput
            label="Address"
            value={address}
            onChangeText={text => {
              setAddress(text);
              setErrors({...errors, address: undefined});
            }}
            placeholder="Enter your address"
            multiline
            numberOfLines={3}
            error={errors.address}
          />

          <TextInput
            label="City"
            value={city}
            onChangeText={text => {
              setCity(text);
              setErrors({...errors, city: undefined});
            }}
            placeholder="Enter your city"
            error={errors.city}
          />

          <TextInput
            label="Postal Code"
            value={postalCode}
            onChangeText={text => {
              setPostalCode(text);
              setErrors({...errors, postalCode: undefined});
            }}
            placeholder="122016"
            keyboardType="number-pad"
            maxLength={6}
            error={errors.postalCode}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentOptions}>
            <TouchableOpacity
              style={[
                styles.paymentOption,
                paymentMethod === 'COD' && styles.paymentOptionSelected,
              ]}
              onPress={() => setPaymentMethod('COD')}>
              <View style={styles.radio}>
                {paymentMethod === 'COD' && <View style={styles.radioSelected} />}
              </View>
              <Text style={styles.paymentOptionText}>Cash on Delivery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentOption,
                paymentMethod === 'Card' && styles.paymentOptionSelected,
              ]}
              onPress={() => setPaymentMethod('Card')}>
              <View style={styles.radio}>
                {paymentMethod === 'Card' && <View style={styles.radioSelected} />}
              </View>
              <Text style={styles.paymentOptionText}>Mock Card Payment</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Items:</Text>
            <Text style={styles.summaryValue}>{cart.items.length}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal:</Text>
            <Text style={styles.summaryValue}>₹{cart.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax:</Text>
            <Text style={styles.summaryValue}>₹{cart.tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>₹{cart.total.toFixed(2)}</Text>
          </View>
        </View>

        <Button
          title="Place Order"
          onPress={handlePlaceOrder}
          loading={loading}
          style={styles.placeOrderButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  scrollContent: {
    padding: theme.spacing.md,
  },
  section: {
    backgroundColor: theme.colors.background.primary,
    borderRadius: theme.spacing.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  paymentOptions: {
    gap: theme.spacing.md,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.grey[30],
    backgroundColor: theme.colors.background.primary,
  },
  paymentOptionSelected: {
    borderColor: theme.colors.primary[100],
    backgroundColor: theme.colors.primary[10],
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.primary[100],
    marginRight: theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary[100],
  },
  paymentOptionText: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  summaryLabel: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
  },
  summaryValue: {
    ...theme.typography.bodyBold,
    color: theme.colors.text.primary,
  },
  totalRow: {
    marginTop: theme.spacing.sm,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.grey[20],
  },
  totalLabel: {
    ...theme.typography.h4,
    color: theme.colors.text.primary,
  },
  totalValue: {
    ...theme.typography.h3,
    color: theme.colors.primary[100],
  },
  placeOrderButton: {
    marginBottom: theme.spacing.xxl,
  },
});
