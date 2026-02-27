import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Dimensions,
  StatusBar,
  Animated,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {productsAPI} from '../services/api';
import {useCartStore} from '../stores/cartStore';
import {Product} from '../types';
import {theme} from '../theme';

const {width, height} = Dimensions.get('window');
const HEADER_MAX_HEIGHT = height * 0.5;
const HEADER_MIN_HEIGHT = 80;

export const ProductDetailsScreen: React.FC<{route: any; navigation: any}> = ({
  route,
  navigation,
}) => {
  const {productId} = route.params;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const scrollY = useRef(new Animated.Value(0)).current;

  const {addToCart, loading: cartLoading} = useCartStore();

  // Mock color options with images
  const colorOptions = [
    {color: 'Pink', image: product?.images?.[0] || 'https://picsum.photos/150?random=1'},
    {color: 'Yellow', image: product?.images?.[1] || 'https://picsum.photos/150?random=2'},
    {color: 'Red', image: product?.images?.[2] || 'https://picsum.photos/150?random=3'},
    {color: 'Purple', image: product?.images?.[3] || 'https://picsum.photos/150?random=4'},
  ];

  const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await productsAPI.getProductById(productId);
      setProduct(data);
      
      // Set defaults
      setSelectedColor('Pink');
      setSelectedSize('M');
    } catch (error) {
      Alert.alert('Error', 'Failed to load product details');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;

    try {
      await addToCart(product.id, quantity);
      Alert.alert('Success', `${product.title} added to cart!`);
    } catch (error) {
      Alert.alert('Error', 'Failed to add item to cart');
    }
  };

  const handleBuyNow = async () => {
    if (!product) return;
    
    try {
      await addToCart(product.id, quantity);
      navigation.navigate('Checkout');
    } catch (error) {
      Alert.alert('Error', 'Failed to proceed to checkout');
    }
  };

  const increaseQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading || !product) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  });

  const imageOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0, HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT],
    outputRange: [1.5, 1, 0.8],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Collapsing Header with Image */}
      <Animated.View style={[styles.header, {height: headerHeight}]}>
        <Animated.Image
          source={{uri: colorOptions.find(c => c.color === selectedColor)?.image || product.images?.[0] || 'https://picsum.photos/400'}}
          style={[
            styles.headerImage,
            {
              opacity: imageOpacity,
              transform: [{scale: imageScale}],
            },
          ]}
          resizeMode="cover"
        />
        
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
      </Animated.View>

      {/* Scrollable Content */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {y: scrollY}}}],
          {useNativeDriver: false}
        )}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Spacer for header */}
        <View style={{height: HEADER_MAX_HEIGHT - 24}} />

        {/* Bottom Sheet Content */}
        <View style={styles.bottomSheet}>
          
          {/* Product Summary */}
          <View style={styles.productSummary}>
            <Image
              source={{uri: colorOptions.find(c => c.color === selectedColor)?.image || product.images?.[0] || 'https://picsum.photos/80'}}
              style={styles.thumbnail}
            />
            <View style={styles.summaryInfo}>
              <Text style={styles.price}>${product.price.toFixed(2)}</Text>
              <View style={styles.selectedOptions}>
                <View style={styles.optionChip}>
                  <Text style={styles.optionChipText}>{selectedColor}</Text>
                </View>
                <View style={styles.optionChip}>
                  <Text style={styles.optionChipText}>{selectedSize}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Color Options */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Color Options</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.colorOptionsScroll}>
              {colorOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.colorOption}
                  onPress={() => setSelectedColor(option.color)}>
                  <Image
                    source={{uri: option.image}}
                    style={styles.colorImage}
                  />
                  {selectedColor === option.color && (
                    <View style={styles.selectedOverlay}>
                      <View style={styles.checkmarkCircle}>
                        <Icon name="check" size={20} color="#FFF" />
                      </View>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Size Options */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Size</Text>
            <View style={styles.sizeOptions}>
              {sizeOptions.map((size) => {
                const isDisabled = size === 'XXL' || size === 'XXXL';
                return (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.sizeButton,
                      selectedSize === size && styles.sizeButtonSelected,
                      isDisabled && styles.sizeButtonDisabled,
                    ]}
                    onPress={() => !isDisabled && setSelectedSize(size)}
                    disabled={isDisabled}>
                    <Text
                      style={[
                        styles.sizeButtonText,
                        selectedSize === size && styles.sizeButtonTextSelected,
                        isDisabled && styles.sizeButtonTextDisabled,
                      ]}>
                      {size}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Quantity */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={decreaseQuantity}>
                <Icon name="minus" size={24} color="#4A90E2" />
              </TouchableOpacity>
              <View style={styles.quantityDisplay}>
                <Text style={styles.quantityText}>{quantity}</Text>
              </View>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={increaseQuantity}>
                <Icon name="plus" size={24} color="#4A90E2" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={{height: 100}} />
        </View>
      </Animated.ScrollView>

      {/* Bottom Actions - Fixed at bottom */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => setIsFavorite(!isFavorite)}>
          <Icon 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={28} 
              color={isFavorite ? "#FF6B6B" : "#000"} 
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addToCartButton}
            onPress={handleAddToCart}
            disabled={cartLoading}>
            <Text style={styles.addToCartText}>Add to cart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buyNowButton}
            onPress={handleBuyNow}
            disabled={cartLoading}>
            <Text style={styles.buyNowText}>Buy now</Text>
          </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F5F5F5',
    overflow: 'hidden',
    zIndex: 10,
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 11,
  },
  scrollContent: {
    flexGrow: 1,
  },
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
    minHeight: height * 0.6,
    marginTop: 16,
  },
  productSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  summaryInfo: {
    flex: 1,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  selectedOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  optionChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
  },
  optionChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 16,
  },
  colorOptionsScroll: {
    gap: 12,
  },
  colorOption: {
    width: 100,
    height: 140,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  colorImage: {
    width: '100%',
    height: '100%',
  },
  selectedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sizeButton: {
    width: (width - 40 - 60) / 6,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeButtonSelected: {
    borderColor: '#4A90E2',
    borderWidth: 2,
    backgroundColor: '#EBF4FF',
  },
  sizeButtonDisabled: {
    backgroundColor: '#F5F5F5',
    opacity: 0.5,
  },
  sizeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  sizeButtonTextSelected: {
    color: '#4A90E2',
    fontWeight: '700',
  },
  sizeButtonTextDisabled: {
    color: '#CCCCCC',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  quantityButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#4A90E2',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityDisplay: {
    flex: 1,
    height: 56,
    backgroundColor: '#F0F5FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  favoriteButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addToCartButton: {
    flex: 1,
    height: 56,
    backgroundColor: '#1C1C1E',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buyNowButton: {
    flex: 1,
    height: 56,
    backgroundColor: '#4A90E2',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
