import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import {TextInput as PaperTextInput, TextInputProps as PaperTextInputProps} from 'react-native-paper';
import {theme} from '../theme';

interface CustomTextInputProps extends Omit<PaperTextInputProps, 'theme' | 'error'> {
  label?: string;
  error?: string;
}

export const TextInput: React.FC<CustomTextInputProps> = ({
  label,
  error,
  style,
  secureTextEntry,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = secureTextEntry === true;

  return (
    <View style={styles.container}>
      <PaperTextInput
        label={label}
        mode="outlined"
        error={!!error}
        secureTextEntry={isPasswordField && !showPassword}
        right={isPasswordField ? (
          <PaperTextInput.Icon
            icon={showPassword ? 'eye-off' : 'eye'}
            onPress={() => setShowPassword(!showPassword)}
          />
        ) : undefined}
        outlineColor={theme.colors.grey[30]}
        activeOutlineColor={theme.colors.primary.main}
        textColor={theme.colors.text.primary}
        style={[styles.input, style]}
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    backgroundColor: theme.colors.background.primary,
    fontSize: 16,
  },
  errorText: {
    color: theme.colors.semantic.error,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});
