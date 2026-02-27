/**
 * Validation Utilities
 */

import {VALIDATION} from '../constants';

export const validateEmail = (email: string): boolean => {
  return VALIDATION.EMAIL_REGEX.test(email.trim());
};

export const validatePhone = (phone: string): boolean => {
  return VALIDATION.PHONE_REGEX.test(phone.trim());
};

export const validatePostalCode = (code: string): boolean => {
  return VALIDATION.POSTAL_CODE_REGEX.test(code.trim());
};

export const validatePassword = (password: string): boolean => {
  return password.length >= VALIDATION.MIN_PASSWORD_LENGTH;
};

export const validateName = (name: string): boolean => {
  return name.trim().length >= VALIDATION.MIN_NAME_LENGTH;
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

/**
 * Form validation errors
 */
export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export const createValidationError = <T>(
  field: keyof T,
  message: string
): ValidationErrors<T> => {
  return {[field]: message} as ValidationErrors<T>;
};
