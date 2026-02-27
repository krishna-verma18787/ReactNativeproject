/**
 * E-Commerce React Native App
 * @format
 */

import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar, View, ActivityIndicator} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {PaperProvider} from 'react-native-paper';

import {AuthNavigator, AppNavigator} from './src/navigation/AppNavigator';
import {useAuthStore} from './src/stores/authStore';
import {useCartStore} from './src/stores/cartStore';

function App(): React.JSX.Element {
  const {isAuthenticated, isFirstTimeUser, loadStoredAuth} = useAuthStore();
  const {loadStoredCart} = useCartStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      await Promise.all([loadStoredAuth(), loadStoredCart()]);
      setIsReady(true);
    };

    initializeApp();
  }, []);

  if (!isReady) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <PaperProvider>
        <SafeAreaProvider>
          <NavigationContainer>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />
            {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
          </NavigationContainer>
        </SafeAreaProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}

export default App;
