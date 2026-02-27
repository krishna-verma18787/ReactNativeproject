import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  TextInput as RNTextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import {theme} from '../theme';
import {passwordRecoveryAPI} from '../services/api';

export const RecoveryCodeScreen: React.FC<{navigation: any; route?: any}> = ({navigation, route}) => {
  const [code, setCode] = useState(['', '', '', '']);
  const [attempts, setAttempts] = useState(0);
  const [validating, setValidating] = useState(false);
  const inputs = useRef<Array<RNTextInput | null>>([]);
  
  const method = route?.params?.method || 'sms';
  const contact = route?.params?.contact || '+98********00';
  const email = route?.params?.email || '';

  const handleCodeChange = async (text: string, index: number) => {
    if (text.length > 1) {
      text = text[text.length - 1];
    }
    
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }

    // Auto-validate when all 4 digits are entered
    if (newCode.every(digit => digit !== '')) {
      setValidating(true);
      try {
        const enteredCode = newCode.join('');
        const response = await passwordRecoveryAPI.validateCode(email, enteredCode);
        
        if (response.success) {
          // Code is valid, navigate to new password screen
          setTimeout(() => {
            navigation.navigate('NewPassword', { email });
          }, 300);
        }
      } catch (error: any) {
        const errorCode = error.response?.data?.error?.code;
        
        if (errorCode === 'MAX_ATTEMPTS') {
          Alert.alert(
            'Maximum Attempts Reached',
            'You have reached the maximum number of attempts. Please try again later.',
            [{
              text: 'OK',
              onPress: () => navigation.navigate('Login')
            }]
          );
        } else {
          // Invalid code
          setAttempts(prev => prev + 1);
          setTimeout(() => {
            setCode(['', '', '', '']);
            inputs.current[0]?.focus();
          }, 500);
          
          if (attempts + 1 >= 3) {
            Alert.alert(
              'Maximum Attempts',
              'You have reached the maximum number of attempts.',
              [{
                text: 'OK',
                onPress: () => navigation.navigate('Login')
              }]
            );
          }
        }
      } finally {
        setValidating(false);
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleSendAgain = async () => {
    try {
      await passwordRecoveryAPI.generateCode(email, method);
      setCode(['', '', '', '']);
      setAttempts(0);
      inputs.current[0]?.focus();
      Alert.alert('Success', 'Recovery code sent again');
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.response?.data?.error?.message || 'Failed to send recovery code'
      );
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
                source={{uri: 'https://picsum.photos/240?random=12'}}
                style={styles.avatar}
              />
            </View>
          </View>
          
          <Text style={styles.title}>Password Recovery</Text>
          <Text style={styles.subtitle}>
            Enter 4-digits code we sent you{'\n'}on your {method === 'sms' ? 'phone number' : 'email'}
          </Text>
          <Text style={styles.contact}>{contact}</Text>

          {/* Code Input */}
          <View style={styles.codeContainer}>
            {code.map((digit, index) => (
              <View key={index} style={styles.codeDotWrapper}>
                <View style={[
                  styles.codeDot,
                  digit && styles.codeDotFilled,
                  validating && styles.codeDotValidating,
                ]} />
                <RNTextInput
                  ref={(ref) => { inputs.current[index] = ref; }}
                  style={styles.hiddenInput}
                  value={digit}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                  autoFocus={index === 0}
                  editable={!validating}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <TouchableOpacity style={styles.sendAgainButton} onPress={handleSendAgain}>
            <Text style={styles.sendAgainText}>Send Again</Text>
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
    marginBottom: 12,
    lineHeight: 22,
  },
  contact: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 40,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  codeDotWrapper: {
    position: 'relative',
  },
  codeDot: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#D4E3FF',
  },
  codeDotFilled: {
    backgroundColor: theme.colors.primary.main,
  },
  codeDotValidating: {
    opacity: 0.5,
  },
  hiddenInput: {
    position: 'absolute',
    width: 50,
    height: 50,
    opacity: 0,
  },
  bottomSection: {
    alignItems: 'center',
    gap: 20,
  },
  sendAgainButton: {
    width: '100%',
    backgroundColor: '#FF6B9D',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  sendAgainText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
  },
});
