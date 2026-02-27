import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useAuthStore} from '../stores/authStore';
import {TextInput} from '../components/TextInput';
import {theme} from '../theme';

export const RegisterScreen: React.FC<{navigation: any}> = ({navigation}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    phone?: string;
  }>({});

  const {register, loading} = useAuthStore();

  const validateForm = () => {
    const newErrors: {name?: string; email?: string; password?: string; phone?: string} = {};

    if (!name) {
      newErrors.name = 'Name is required';
    }

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await register(email, password, name);
      // Navigate to onboarding cards
      navigation.navigate('HelloCard');
    } catch (error: any) {
      Alert.alert(
        'Registration Failed',
        error.response?.data?.error?.message || 'Failed to create account',
      );
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Decorative Background Elements */}
      <View style={styles.decorativeContainer}>
        <View style={[styles.bubble, styles.bubble1]} />
        <View style={[styles.bubble, styles.bubble2]} />
        <View style={[styles.bubble, styles.bubble3]} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          {/* Main Content */}
          <View style={styles.content}>
            {/* Branding */}
            <View style={styles.brandingContainer}>
              <View style={styles.logoContainer}>
                <Text style={styles.logo}>🛍️</Text>
              </View>
              <Text style={styles.brandName}>Shoppe</Text>
              <Text style={styles.tagline}>Beautiful e-Commerce UI Kit{"\n"}for your online store</Text>
            </View>

            <Text style={styles.title}>Create Account</Text>

            <View style={styles.form}>
              <TextInput
                label="Name"
                value={name}
                onChangeText={text => {
                  setName(text);
                  setErrors({...errors, name: undefined});
                }}
                placeholder="Enter your name"
                autoCapitalize="words"
                error={errors.name}
              />

              <TextInput
                label="Email"
                value={email}
                onChangeText={text => {
                  setEmail(text);
                  setErrors({...errors, email: undefined});
                }}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
              />

              <TextInput
                label="Password"
                value={password}
                onChangeText={text => {
                  setPassword(text);
                  setErrors({...errors, password: undefined});
                }}
                placeholder="Enter your password"
                secureTextEntry
                error={errors.password}
              />

              <TextInput
                label="Your number"
                value={phone}
                onChangeText={text => {
                  setPhone(text);
                  setErrors({...errors, phone: undefined});
                }}
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
                error={errors.phone}
              />

              <TouchableOpacity
                style={styles.startButton}
                onPress={handleRegister}
                disabled={loading}>
                <Text style={styles.startButtonText}>
                  {loading ? 'Loading...' : "Let's get started"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Link */}
            <TouchableOpacity 
              style={styles.bottomLink}
              onPress={() => navigation.navigate('Login')}>
              <Text style={styles.bottomLinkText}>
                Already have an account? <Text style={styles.linkHighlight}>Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  decorativeContainer: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    top: 0,
  },
  bubble: {
    position: 'absolute',
    borderRadius: 1000,
    backgroundColor: '#E8F0FF',
  },
  bubble1: {
    width: 200,
    height: 200,
    top: -100,
    left: -50,
    opacity: 0.5,
  },
  bubble2: {
    width: 150,
    height: 150,
    top: 50,
    right: -75,
    opacity: 0.3,
  },
  bubble3: {
    width: 100,
    height: 100,
    top: 150,
    left: 50,
    opacity: 0.4,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  brandingContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: theme.colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    fontSize: 28,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 20,
    letterSpacing: 0.4,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '400',
    color: '#8E8E93',
    marginBottom: 48,
  },
  form: {
    gap: 12,
  },
  inputContainer: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  input: {
    fontSize: 17,
    fontWeight: '400',
  },
  errorText: {
    fontSize: 13,
    color: '#FF3B30',
    marginTop: 4,
  },
  startButton: {
    backgroundColor: theme.colors.primary.main,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: theme.colors.primary.main,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  bottomLink: {
    marginTop: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  bottomLinkText: {
    fontSize: 15,
    fontWeight: '400',
    color: '#8E8E93',
  },
  linkHighlight: {
    color: theme.colors.primary.main,
    fontWeight: '600',
  },
});
