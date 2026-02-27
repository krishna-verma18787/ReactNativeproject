import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  TextInput as RNTextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useAuthStore} from '../stores/authStore';
import {theme} from '../theme';
import {PopupModal} from '../components/PopupModal';

export const PasswordScreen: React.FC<{navigation: any; route?: any}> = ({navigation, route}) => {
  const [password, setPassword] = useState('');
  const [isError, setIsError] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showMaxAttemptsModal, setShowMaxAttemptsModal] = useState(false);
  const {login} = useAuthStore();
  const email = route?.params?.email || '';
  const userName = route?.params?.userName || 'User';
  const MAX_LENGTH = 8;
  const MAX_ATTEMPTS = 3;

  const handleSubmit = async () => {
    try {
      await login(email, password);
      // Navigate to HelloCard on success
      navigation.navigate('HelloCard');
    } catch {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= MAX_ATTEMPTS) {
        setShowMaxAttemptsModal(true);
      } else {
        setIsError(true);
        setShowForgotPassword(true);
        setTimeout(() => {
          setPassword('');
          setIsError(false);
        }, 1500);
      }
    }
  };

  useEffect(() => {
    if (password.length === MAX_LENGTH) {
      handleSubmit();
    }
  }, [password]);

  const handlePasswordChange = (text: string) => {
    if (text.length <= MAX_LENGTH) {
      setPassword(text);
      setIsError(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      
      {/* Decorative Background */}
      <View style={styles.decorativeContainer}>
        <View style={styles.bubble1} />
        <View style={styles.bubble2} />
      </View>

      <View style={styles.content}>
        {/* User Profile */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarContainer}>
              <Image
                source={{uri: 'https://picsum.photos/300?random=10'}}
                style={styles.avatar}
              />
            </View>
          </View>
          <Text style={styles.greeting}>Hello, {userName}!!</Text>
        </View>

        {/* Password Input */}
        <View style={styles.formSection}>
          <Text style={styles.label}>Type your password</Text>
          
          {/* Password Dots */}
          <View style={styles.dotsContainer}>
            {Array.from({length: MAX_LENGTH}).map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index < password.length && styles.dotFilled,
                  isError && index < password.length && styles.dotError,
                ]}
              />
            ))}
          </View>

          {/* Hidden Input */}
          <RNTextInput
            value={password}
            onChangeText={handlePasswordChange}
            maxLength={MAX_LENGTH}
            secureTextEntry
            autoFocus
            keyboardType="default"
            style={styles.hiddenInput}
          />

          {/* Forgot Password Link */}
          {showForgotPassword && (
            <TouchableOpacity 
              style={styles.forgotPasswordButton}
              onPress={() => navigation.navigate('PasswordRecovery', {email})}>
              <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Bottom Action */}
        <View style={styles.bottomSection}>
          <TouchableOpacity 
            style={styles.notYouContainer}
            onPress={() => navigation.goBack()}>
            <Text style={styles.notYouText}>Not you?</Text>
            <View style={styles.arrowButton}>
              <Text style={styles.arrowIcon}>→</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Maximum Attempts Modal */}
      <PopupModal
        visible={showMaxAttemptsModal}
        type="error"
        title="Maximum Attempts"
        message="You reached out maximum amount of attempts. Please, try later."
        confirmText="Okay"
        onConfirm={() => {
          setShowMaxAttemptsModal(false);
          navigation.navigate('Login');
        }}
      />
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
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    textAlign: 'center',
  },
  formSection: {
    flex: 1,
    justifyContent: 'center',
    marginTop: -80,
  },
  label: {
    fontSize: 18,
    fontWeight: '400',
    color: '#000000',
    marginBottom: 32,
    textAlign: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E0E0E0',
  },
  dotFilled: {
    backgroundColor: theme.colors.primary.main,
  },
  dotError: {
    backgroundColor: '#FF9500',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  forgotPasswordButton: {
    marginTop: 40,
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: 18,
    fontWeight: '400',
    color: '#000000',
  },
  bottomSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  notYouContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notYouText: {
    fontSize: 18,
    fontWeight: '400',
    color: '#000000',
  },
  arrowButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
