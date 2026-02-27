import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {theme} from '../theme';
import {useAuthStore} from '../stores/authStore';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

const PAGES_DATA = [
  {
    title: 'Welcome',
    description: 'Discover amazing products\nfrom top brands',
    image1: 'https://picsum.photos/400/560?random=20',
    image2: 'https://picsum.photos/400/560?random=21',
    bgLeft: '#B8D4E8',
    bgRight: '#F5D6D6',
  },
  {
    title: 'Hello',
    description: 'Lorem ipsum dolor sit amet,\nconsectetur adipiscing elit.\nSed non consectetur turpis.\nMorbi eu eleifend lacus.',
    image1: 'https://picsum.photos/400/560?random=22',
    image2: null,
    bgLeft: '#FFD4E0',
    bgRight: null,
  },
  {
    title: 'Explore',
    description: 'Shop with confidence and\nenjoy exclusive deals',
    image1: 'https://picsum.photos/400/560?random=23',
    image2: 'https://picsum.photos/400/560?random=24',
    bgLeft: '#E8E0FF',
    bgRight: '#FFE0B8',
  },
  {
    title: 'Ready?',
    description: 'Lorem ipsum dolor sit amet,\nconsectetur adipiscing elit.',
    image1: 'https://picsum.photos/400/560?random=25',
    image2: 'https://picsum.photos/400/560?random=26',
    bgLeft: '#B8D4E8',
    bgRight: '#F5D6D6',
  },
];

export const ReadyCardScreen: React.FC<{navigation: any}> = ({navigation}) => {
  const {setFirstTimeUserComplete} = useAuthStore();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const page = Math.round(offsetX / SCREEN_WIDTH);
    setCurrentPage(page);
  };

  const handleStart = async () => {
    await setFirstTimeUserComplete();
    // Reset navigation to MainTabs (HomeScreen)
    navigation.reset({
      index: 0,
      routes: [{name: 'MainTabs'}],
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      
      {/* Decorative Background */}
      <View style={styles.decorativeContainer}>
        <View style={styles.bubbleBlue} />
        <View style={styles.bubbleBeige} />
      </View>

      <View style={styles.content}>
        {/* Scrollable Pages */}
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.scrollView}>
          {PAGES_DATA.map((page, index) => (
            <View key={index} style={styles.pageContainer}>
              <View style={styles.card}>
                {/* Profile Images */}
                <View style={styles.profileContainer}>
                  {page.image1 && (
                    <Image
                      source={{uri: page.image1}}
                      style={[
                        styles.profileImage,
                        page.image2 ? styles.profileLeft : styles.profileSingle,
                        {backgroundColor: page.bgLeft},
                      ]}
                    />
                  )}
                  {page.image2 && (
                    <Image
                      source={{uri: page.image2}}
                      style={[
                        styles.profileImage,
                        styles.profileRight,
                        {backgroundColor: page.bgRight},
                      ]}
                    />
                  )}
                </View>

                {/* Card Content */}
                <View style={styles.cardContent}>
                  <Text style={styles.title}>{page.title}</Text>
                  <Text style={styles.description}>{page.description}</Text>

                  {/* Action Button - Show only on last page */}
                  {index === PAGES_DATA.length - 1 && (
                    <TouchableOpacity
                      style={styles.startButton}
                      onPress={handleStart}>
                      <Text style={styles.startButtonText}>Let's Start</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          {PAGES_DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                currentPage === index && styles.progressDotActive,
              ]}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  decorativeContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
  },
  bubbleBlue: {
    position: 'absolute',
    width: 450,
    height: 450,
    backgroundColor: theme.colors.primary.main,
    top: -200,
    left: -100,
    transform: [{rotate: '25deg'}],
  },
  bubbleBeige: {
    position: 'absolute',
    width: 300,
    height: 300,
    backgroundColor: '#F5E6D3',
    top: -50,
    right: -80,
    transform: [{rotate: '35deg'}],
  },
  content: {
    flex: 1,
    paddingHorizontal: 0,
    paddingTop: 100,
    paddingBottom: 50,
    justifyContent: 'space-between',
  },
  scrollView: {
    flex: 1,
  },
  pageContainer: {
    width: SCREEN_WIDTH,
    paddingHorizontal: 24,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  profileContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },
  profileImage: {
    width: 200,
    height: 280,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  profileLeft: {
    backgroundColor: '#B8D4E8',
    marginRight: -20,
    zIndex: 1,
  },
  profileSingle: {
    marginRight: 0,
  },
  profileRight: {
    backgroundColor: '#F5D6D6',
    zIndex: 2,
  },
  cardContent: {
    flex: 1,
    paddingHorizontal: 40,
    paddingVertical: 40,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    fontWeight: '400',
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  startButton: {
    backgroundColor: theme.colors.primary.main,
    borderRadius: 32,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primary.main,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 32,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D1D1D6',
  },
  progressDotActive: {
    backgroundColor: theme.colors.primary.main,
    width: 12,
    height: 12,
  },
});
