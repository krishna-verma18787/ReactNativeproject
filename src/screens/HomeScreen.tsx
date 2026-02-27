import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  StatusBar,
  ScrollView,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useProductsStore} from '../stores/productsStore';
import {useAuthStore} from '../stores/authStore';
import {Product} from '../types';
import {theme} from '../theme';

const {width} = Dimensions.get('window');
const PRODUCT_CARD_WIDTH = (width - 48) / 2;

export const HomeScreen: React.FC<{navigation: any}> = ({navigation}) => {
  const {
    products,
    categories,
    loading,
    fetchProducts,
    fetchCategories,
  } = useProductsStore();

  const {user} = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);
  const [countdown, setCountdown] = useState({hours: 0, minutes: 36, seconds: 59});

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [fetchCategories, fetchProducts]);

  // Countdown timer for Flash Sale
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return {...prev, seconds: prev.seconds - 1};
        } else if (prev.minutes > 0) {
          return {...prev, minutes: prev.minutes - 1, seconds: 59};
        } else if (prev.hours > 0) {
          return {...prev, hours: prev.hours - 1, minutes: 59, seconds: 59};
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchProducts({page: 1});
    setRefreshing(false);
  };

  const userName = user?.name || 'User';
  const firstName = userName.split(' ')[0];

  const renderProductCard = (item: Product, index: number, showDiscount = false, section = '') => (
    <TouchableOpacity
      key={`${section}-${item.id}-${index}`}
      style={[
        styles.productCard,
        index % 2 === 1 && styles.productCardRight,
      ]}
      onPress={() => navigation.navigate('ProductDetails', {productId: item.id})}>
      <View style={styles.productImageContainer}>
        <Image
          source={{uri: item.images?.[0] || 'https://picsum.photos/150'}}
          style={styles.productImage}
          resizeMode="cover"
        />
        {showDiscount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>50%{'\n'}OFF</Text>
          </View>
        )}
        <TouchableOpacity style={styles.favoriteButton}>
          <Icon name="heart-outline" size={20} color="#000" />
        </TouchableOpacity>
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productDescription} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCircularProduct = (item: Product) => (
    <TouchableOpacity
      style={styles.circularProduct}
      onPress={() => navigation.navigate('ProductDetails', {productId: item.id})}>
      <Image
        source={{uri: item.images?.[0] || 'https://picsum.photos/80'}}
        style={styles.circularProductImage}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  const renderStoryCard = (item: Product, color: string) => (
    <TouchableOpacity
      style={[styles.storyCard, {backgroundColor: color}]}
      onPress={() => navigation.navigate('ProductDetails', {productId: item.id})}>
      <Image
        source={{uri: item.images?.[0] || 'https://picsum.photos/150'}}
        style={styles.storyImage}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  const renderCategoryCard = (category: any, color: string, index: number) => (
    <TouchableOpacity style={styles.categoryCard}>
      <View style={[styles.categoryImageContainer, {backgroundColor: color}]}>
        <Image
          source={{uri: `https://picsum.photos/150?random=${30 + index}`}}
          style={styles.categoryImage}
          resizeMode="cover"
        />
      </View>
      <Text style={styles.categoryName}>{category.name}</Text>
      <Text style={styles.categoryCount}>{(index + 1) * 10}</Text>
    </TouchableOpacity>
  );

  const storyColors = ['#4A90E2', '#FF6B9D', '#50C878', '#FFB84D'];
  const categoryColors = ['#FFD4A3', '#FF6B6B', '#4ECDC4', '#95E1D3', '#C7B3E5', '#FFB6B9', '#A8D8EA', '#FFAAA5'];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Image
            source={{uri: 'https://picsum.photos/40?random=100'}}
            style={styles.profileImage}
          />
          <TouchableOpacity style={styles.activityButton}>
            <Text style={styles.activityButtonText}>My Activity</Text>
          </TouchableOpacity>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="calendar-blank" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="bell-outline" size={24} color="#000" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="cog-outline" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.greeting}>Hello, {firstName}!</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }>
        
        {/* Announcement */}
        <View style={styles.announcement}>
          <View style={styles.announcementContent}>
            <Text style={styles.announcementTitle}>Announcement</Text>
            <Text style={styles.announcementText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
            </Text>
          </View>
          <TouchableOpacity style={styles.announcementButton}>
            <Icon name="arrow-right" size={24} color="#4A90E2" />
          </TouchableOpacity>
        </View>

        {/* Recently Viewed */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recently viewed</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}>
            {products.slice(0, 5).map((item) => (
              <TouchableOpacity key={item.id} style={styles.recentlyViewedItem}>
                <Image
                  source={{uri: item.images?.[0] || 'https://picsum.photos/60'}}
                  style={styles.recentlyViewedImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* My Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Orders</Text>
          <View style={styles.ordersContainer}>
            <TouchableOpacity style={styles.orderButton} onPress={() => navigation.navigate('Orders')}>
              <Text style={styles.orderButtonText}>To Pay</Text>
              <Icon name="chevron-right" size={20} color="#4A90E2" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.orderButton} onPress={() => navigation.navigate('Orders')}>
              <Text style={styles.orderButtonText}>To Receive</Text>
              <Icon name="chevron-right" size={20} color="#4A90E2" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.orderButton} onPress={() => navigation.navigate('Orders')}>
              <Text style={styles.orderButtonText}>To Review</Text>
              <Icon name="chevron-right" size={20} color="#4A90E2" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Stories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}>
            {products.slice(0, 4).map((item, index) => (
              <React.Fragment key={`story-${item.id}-${index}`}>
                {renderStoryCard(item, storyColors[index])}
              </React.Fragment>
            ))}
          </ScrollView>
        </View>

        {loading && products.length === 0 ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary.main} />
          </View>
        ) : (
          <>
            {/* New Items */}
            {products.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>New Items</Text>
                  <TouchableOpacity>
                    <View style={styles.seeAllButton}>
                      <Text style={styles.seeAllText}>See All</Text>
                      <Icon name="arrow-right" size={18} color="#4A90E2" />
                    </View>
                  </TouchableOpacity>
                </View>
                <View style={styles.productGrid}>
                  {products.slice(0, 4).map((item, index) => renderProductCard(item, index, false, 'new'))}
                </View>
              </View>
            )}

            {/* Most Popular */}
            {products.length > 4 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Most Popular</Text>
                  <TouchableOpacity>
                    <View style={styles.seeAllButton}>
                      <Text style={styles.seeAllText}>See All</Text>
                      <Icon name="arrow-right" size={18} color="#4A90E2" />
                    </View>
                  </TouchableOpacity>
                </View>
                <View style={styles.productGrid}>
                  {products.slice(4, 8).map((item, index) => renderProductCard(item, index, false, 'popular'))}
                </View>
              </View>
            )}

            {/* Categories */}
            {categories.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Categories</Text>
                  <TouchableOpacity>
                    <View style={styles.seeAllButton}>
                      <Text style={styles.seeAllText}>See All</Text>
                      <Icon name="arrow-right" size={18} color="#4A90E2" />
                    </View>
                  </TouchableOpacity>
                </View>
                <View style={styles.categoriesGrid}>
                  {categories.slice(0, 8).map((category, index) => (
                    <React.Fragment key={`category-${category.id}-${index}`}>
                      {renderCategoryCard(category, categoryColors[index % categoryColors.length], index)}
                    </React.Fragment>
                  ))}
                </View>
              </View>
            )}

            {/* Flash Sale */}
            {products.length > 8 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Flash Sale</Text>
                  <View style={styles.countdown}>
                    <Icon name="clock-outline" size={18} color="#4A90E2" />
                    <Text style={styles.countdownText}>
                      {String(countdown.hours).padStart(2, '0')} : {String(countdown.minutes).padStart(2, '0')} : {String(countdown.seconds).padStart(2, '0')}
                    </Text>
                  </View>
                </View>
                <View style={styles.productGrid}>
                  {products.slice(8, 14).map((item, index) => renderProductCard(item, index, true, 'flash'))}
                </View>
              </View>
            )}

            {/* Top Products */}
            {products.length > 14 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Top Products</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalScroll}>
                  {products.slice(14, 20).map((item, index) => (
                    <React.Fragment key={`top-${item.id}-${index}`}>
                      {renderCircularProduct(item)}
                    </React.Fragment>
                  ))}
                </ScrollView>
              </View>
            )}

            {/* Just For You */}
            {products.length > 20 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Just For You ⭐</Text>
                </View>
                <View style={styles.productGrid}>
                  {products.slice(20, 26).map((item, index) => renderProductCard(item, index, false, 'foryou'))}
                </View>
              </View>
            )}
          </>
        )}
        
        <View style={{height: 20}} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  activityButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 'auto',
  },
  activityButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    position: 'relative',
    padding: 4,
  },
  notificationDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  announcement: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 20,
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
  },
  announcementContent: {
    flex: 1,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
  },
  announcementText: {
    fontSize: 13,
    color: '#8E8E93',
    lineHeight: 18,
  },
  announcementButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginLeft: 12,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
  },
  horizontalScroll: {
    paddingRight: 20,
    gap: 12,
  },
  recentlyViewedItem: {
    marginRight: 12,
  },
  recentlyViewedImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#F0F0F0',
  },
  ordersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  orderButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  orderButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000000',
  },
  storyCard: {
    width: 120,
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
  },
  storyImage: {
    width: '100%',
    height: '100%',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  productCard: {
    width: PRODUCT_CARD_WIDTH,
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  productCardRight: {
    // No margin needed with padding approach
  },
  productImageContainer: {
    width: '100%',
    height: PRODUCT_CARD_WIDTH * 1.3,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 14,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productInfo: {
    paddingTop: 8,
  },
  productDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: '#8E8E93',
    marginBottom: 4,
    lineHeight: 18,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
  circularProduct: {
    marginRight: 12,
  },
  circularProductImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#F0F0F0',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  categoryCard: {
    width: (width - 40 - 18) / 4,
    marginHorizontal: 6,
    marginBottom: 16,
    alignItems: 'center',
  },
  categoryImageContainer: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 2,
  },
  categoryCount: {
    fontSize: 11,
    color: '#8E8E93',
    textAlign: 'center',
  },
  countdown: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countdownText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
});
