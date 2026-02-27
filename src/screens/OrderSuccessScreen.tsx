import React from 'react';
import {View, Text, StyleSheet, StatusBar} from 'react-native';
import {Button} from '../components/Button';
import {theme} from '../theme';

export const OrderSuccessScreen: React.FC<{route: any; navigation: any}> = ({
  route,
  navigation,
}) => {
  const {orderId, amount} = route.params;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background.primary} />
      <View style={styles.content}>
        <Text style={styles.icon}>✓</Text>
        <Text style={styles.title}>Order Placed Successfully!</Text>
        <Text style={styles.subtitle}>
          Thank you for your order
        </Text>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Order ID:</Text>
          <Text style={styles.infoValue}>{orderId}</Text>
          
          <Text style={styles.infoLabel}>Amount:</Text>
          <Text style={styles.infoValue}>₹{amount.toFixed(2)}</Text>
        </View>

        <Text style={styles.message}>
          Your order has been placed successfully and will be delivered soon.
        </Text>

        <Button
          title="View Orders"
          onPress={() => navigation.navigate('MainTabs', {screen: 'Orders'})}
          style={styles.button}
        />
        
        <Button
          title="Continue Shopping"
          onPress={() => navigation.navigate('MainTabs', {screen: 'Home'})}
          variant="outline"
          style={styles.button}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  icon: {
    fontSize: 80,
    color: theme.colors.semantic.success,
    marginBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...theme.typography.h4,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xxl,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: theme.colors.background.primary,
    borderRadius: theme.spacing.md,
    padding: theme.spacing.xl,
    width: '100%',
    marginBottom: theme.spacing.xl,
    ...theme.shadows.md,
  },
  infoLabel: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.sm,
  },
  infoValue: {
    ...theme.typography.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xxl,
    lineHeight: 24,
  },
  button: {
    width: '100%',
    marginBottom: theme.spacing.md,
  },
});
