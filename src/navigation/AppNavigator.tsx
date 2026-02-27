import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAuthStore} from '../stores/authStore';

// Auth Screens
import {StartScreen} from '../screens/StartScreen';
import {LoginScreen} from '../screens/LoginScreen';
import {RegisterScreen} from '../screens/RegisterScreen';
import {PasswordScreen} from '../screens/PasswordScreen'; 
import {PasswordRecoveryScreen} from '../screens/PasswordRecoveryScreen';
import {RecoveryCodeScreen} from '../screens/RecoveryCodeScreen';
import {NewPasswordScreen} from '../screens/NewPasswordScreen'; 
import {HelloCardScreen} from '../screens/HelloCardScreen';
import {ReadyCardScreen} from '../screens/ReadyCardScreen';

// Main Screens
import {HomeScreen} from '../screens/HomeScreen';
import {ProductDetailsScreen} from '../screens/ProductDetailsScreen';
import {CartScreen} from '../screens/CartScreen';
import {CheckoutScreen} from '../screens/CheckoutScreen';
import {OrderSuccessScreen} from '../screens/OrderSuccessScreen';
import {OrdersScreen} from '../screens/OrdersScreen';
import {OrderDetailsScreen} from '../screens/OrderDetailsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab icon component
const TabIcon: React.FC<{label: string; focused: boolean; color: string}> = ({
  label,
  focused,
  color,
}) => {
  const getIconName = (label: string) => {
    switch (label) {
      case 'Home':
        return focused ? 'home' : 'home-outline';
      case 'Cart':
        return focused ? 'heart' : 'heart-outline';
      case 'Orders':
        return focused ? 'shopping' : 'shopping-outline';
      case 'Profile':
        return focused ? 'account' : 'account-outline';
      default:
        return 'circle';
    }
  };

  return (
    <Icon name={getIconName(label)} size={26} color={color} />
  );
};

// Main Tabs Navigator
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color}) => (
          <TabIcon label={route.name} focused={focused} color={color} />
        ),
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
          borderTopWidth: 1,
          borderTopColor: '#F0F0F0',
          backgroundColor: '#FFFFFF',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerShown: false,
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
    </Tab.Navigator>
  );
};

// Auth Stack Navigator
export const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Start" component={StartScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Password" component={PasswordScreen} /> 
      <Stack.Screen name="PasswordRecovery" component={PasswordRecoveryScreen} />
      <Stack.Screen name="RecoveryCode" component={RecoveryCodeScreen} />
      <Stack.Screen name="NewPassword" component={NewPasswordScreen} /> 
      <Stack.Screen name="HelloCard" component={HelloCardScreen} />
      <Stack.Screen name="ReadyCard" component={ReadyCardScreen} />
    </Stack.Navigator>
  );
};

// Main App Navigator
export const AppNavigator = () => {
  const {isFirstTimeUser} = useAuthStore();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={isFirstTimeUser ? 'ReadyCard' : 'MainTabs'}>
      <Stack.Screen name="ReadyCard" component={ReadyCardScreen} />
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{title: 'Checkout', headerShown: true}}
      />
      <Stack.Screen
        name="OrderSuccess"
        component={OrderSuccessScreen}
        options={{
          title: 'Order Confirmation',
          headerShown: true,
          headerLeft: () => null,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetailsScreen}
        options={{title: 'Order Details', headerShown: true}}
      />
    </Stack.Navigator>
  );
};
