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
  ActivityIndicator,
  Alert,
} from 'react-native';
import {theme} from '../theme';
import {passwordRecoveryAPI} from '../services/api';
import {PopupModal} from '../components/PopupModal';
import {TextInput} from '../components/TextInput';

export const NewPasswordScreen: React.FC<{navigation: any; route?: any}> = ({navigation, route}) => {
  const [newPassword, setNewPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{newPassword?: string; repeatPassword?: string}>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const email = route?.params?.email || '';

  const handleSave = async () => {
    console.log('Save button clicked');
    console.log('New password:', newPassword);
    console.log('Repeat password:', repeatPassword);
    console.log('Email:', email);
    
    // Clear previous errors
    setErrors({});
    
    // Validation
    const newErrors: {newPassword?: string; repeatPassword?: string} = {};
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required';
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    }

    if (!repeatPassword) {
      newErrors.repeatPassword = 'Please repeat your password';
    } else if (newPassword !== repeatPassword) {
      newErrors.repeatPassword = 'Passwords do not match';
    }

    // Show errors if any
    if (Object.keys(newErrors).length > 0) {
      console.log('Validation errors:', newErrors);
      setErrors(newErrors);
      return;
    }

    console.log('Validation passed, calling API...');
    setLoading(true);
    try {
      const response = await passwordRecoveryAPI.resetPassword(email, newPassword);
      console.log('Password reset successful:', response);
      
      // Clear form
      setNewPassword('');
      setRepeatPassword('');
      setLoading(false);
      
      // Show success modal
      setShowSuccessModal(true);
    } catch (error: any) {
      console.error('Password reset error:', error);
      setLoading(false);
      
      // Show user-friendly error message
      const errorMessage = error?.response?.data?.error?.message 
        || error?.message 
        || 'Failed to reset password. Please try again.';
      
      Alert.alert(
        'Password Reset Failed',
        errorMessage,
        [
          { 
            text: 'Try Again', 
            style: 'default' 
          },
          {
            text: 'Use Demo Mode',
            style: 'cancel',
            onPress: () => {
              // For demo purposes, show success modal anyway
              setShowSuccessModal(true);
            }
          }
        ]
      );
    }
  };

  const handleSuccessConfirm = () => {
    console.log('Success confirmed, navigating to Login...');
    setShowSuccessModal(false);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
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
                source={{uri: 'https://picsum.photos/240?random=13'}}
                style={styles.avatar}
              />
            </View>
          </View>
          
          <Text style={styles.title}>Setup New Password</Text>
          <Text style={styles.subtitle}>
            Please, setup a new password{'\n'}for your account
          </Text>

          {/* Form */}
          <View style={styles.form}>
            <TextInput
              label="New Password"
              value={newPassword}
              onChangeText={(text) => {
                setNewPassword(text);
                if (errors.newPassword) {
                  setErrors({...errors, newPassword: undefined});
                }
              }}
              secureTextEntry
              error={errors.newPassword}
            />
            
            <TextInput
              label="Repeat Password"
              value={repeatPassword}
              onChangeText={(text) => {
                setRepeatPassword(text);
                if (errors.repeatPassword) {
                  setErrors({...errors, repeatPassword: undefined});
                }
              }}
              secureTextEntry
              error={errors.repeatPassword}
            />
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>Save</Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Success Modal */}
      <PopupModal
        visible={showSuccessModal}
        type="success"
        title="Success"
        message="Password has been reset successfully"
        confirmText="OK"
        onConfirm={handleSuccessConfirm}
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
  form: {
    width: '100%',
    gap: 16,
  },
  bottomSection: {
    alignItems: 'center',
    gap: 20,
  },
  saveButton: {
    width: '100%',
    backgroundColor: theme.colors.primary.main,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
  },
});
