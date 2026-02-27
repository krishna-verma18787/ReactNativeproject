import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {theme} from '../theme';
import {passwordRecoveryAPI} from '../services/api';

export const PasswordRecoveryScreen: React.FC<{navigation: any; route?: any}> = ({navigation, route}) => {
  const [selectedMethod, setSelectedMethod] = useState<'sms' | 'email'>('sms');
  const [loading, setLoading] = useState(false);
  const email = route?.params?.email || '';

  const handleNext = async () => {
    console.log('Password Recovery - Next button clicked');
    console.log('Email:', email);
    console.log('Selected method:', selectedMethod);

    if (!email) {
      Alert.alert('Error', 'Email address is required. Please login first.');
      navigation.navigate('Login');
      return;
    }

    setLoading(true);
    console.log('Generating recovery code...');
    
    try {
      const response = await passwordRecoveryAPI.generateCode(email, selectedMethod);
      console.log('Recovery code generated:', response);
      
      if (selectedMethod === 'sms') {
        navigation.navigate('RecoveryCode', {
          method: 'sms',
          contact: '+98********00',
          email,
          // For development, pass the code
          devCode: response.code,
        });
      } else {
        navigation.navigate('RecoveryCode', {
          method: 'email',
          contact: email,
          email,
          devCode: response.code,
        });
      }
    } catch (error: any) {
      console.error('Password recovery error:', error);
      console.error('Error response:', error.response?.data);
      Alert.alert(
        'Error',
        error.response?.data?.error?.message || error.message || 'Failed to generate recovery code'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      
      {/* Decorative Background */}
      <View style={styles.decorativeContainer}>
        <View style={styles.bubble1} />
        <View style={styles.bubble2} />
      </View>

      <View style={styles.content}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarContainer}>
              <Image
                source={{uri: 'https://picsum.photos/240?random=11'}}
                style={styles.avatar}
              />
            </View>
          </View>
          
          <Text style={styles.title}>Password Recovery</Text>
          <Text style={styles.subtitle}>
            How you would like to restore{'\n'}your password?
          </Text>

          {/* Recovery Options */}
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[
                styles.optionButton,
                selectedMethod === 'sms' && styles.optionButtonActive,
              ]}
              onPress={() => setSelectedMethod('sms')}>
              <Text style={styles.optionText}>SMS</Text>
              <View style={[
                styles.checkmark,
                selectedMethod === 'sms' && styles.checkmarkActive,
              ]}>
                {selectedMethod === 'sms' && <Text style={styles.checkmarkIcon}>✓</Text>}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.optionButton,
                selectedMethod === 'email' && styles.optionButtonActive,
              ]}
              onPress={() => setSelectedMethod('email')}>
              <Text style={styles.optionText}>Email</Text>
              <View style={[
                styles.checkmark,
                selectedMethod === 'email' && styles.checkmarkActive,
              ]}>
                {selectedMethod === 'email' && <Text style={styles.checkmarkIcon}>✓</Text>}
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={[styles.nextButton, loading && styles.nextButtonDisabled]}
            onPress={handleNext}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.nextButtonText}>Next</Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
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
  bubble1: {
    position: 'absolute',
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: theme.colors.primary.main,
    top: -250,
    left: -150,
  },
  bubble2: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#D4E3FF',
    top: -100,
    right: -50,
  },
  content: {
    flex: 1,
    paddingHorizontal: 40,
    paddingTop: 80,
    paddingBottom: 50,
    justifyContent: 'space-between',
  },
  profileSection: {
    alignItems: 'center',
    marginTop: 40,
  },
  avatarWrapper: {
    marginBottom: 24,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    borderWidth: 6,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#666666',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  optionsContainer: {
    width: '100%',
    gap: 16,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F0F0F0',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonActive: {
    backgroundColor: '#E8F0FF',
    borderColor: theme.colors.primary.main,
  },
  optionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    flex: 1,
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D0D0D0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkActive: {
    backgroundColor: theme.colors.primary.main,
  },
  checkmarkIcon: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomSection: {
    alignItems: 'center',
    gap: 20,
  },
  nextButton: {
    width: '100%',
    backgroundColor: theme.colors.primary.main,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
  },
});
