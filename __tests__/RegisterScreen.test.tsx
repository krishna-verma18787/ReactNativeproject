import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {RegisterScreen} from '../src/screens/RegisterScreen';
import {useAuthStore} from '../src/stores/authStore';
import {Alert} from 'react-native';

// Mock the auth store
jest.mock('../src/stores/authStore');
jest.spyOn(Alert, 'alert');

describe('RegisterScreen', () => {
  const mockRegister = jest.fn();
  const mockNavigation = {
    navigate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthStore as unknown as jest.Mock).mockReturnValue({
      register: mockRegister,
      loading: false,
    });
  });

  it('renders correctly', () => {
    const {getByPlaceholderText, getByText} = render(
      <RegisterScreen navigation={mockNavigation} />,
    );

    expect(getByText('Register Yourself')).toBeTruthy();
    expect(getByPlaceholderText('Enter your name')).toBeTruthy();
    expect(getByPlaceholderText('Enter your email')).toBeTruthy();
    expect(getByPlaceholderText('Enter your password')).toBeTruthy();
    expect(getByText('Create Account')).toBeTruthy();
  });

  it('shows validation errors for empty fields', async () => {
    const {getByText, queryByText} = render(
      <RegisterScreen navigation={mockNavigation} />,
    );

    const createAccountButton = getByText('Create Account');
    fireEvent.press(createAccountButton);

    await waitFor(() => {
      expect(queryByText('Name is required')).toBeTruthy();
      expect(queryByText('Email is required')).toBeTruthy();
      expect(queryByText('Password is required')).toBeTruthy();
    });
  });

  it('shows validation error for invalid email', async () => {
    const {getByPlaceholderText, getByText, queryByText} = render(
      <RegisterScreen navigation={mockNavigation} />,
    );

    const nameInput = getByPlaceholderText('Enter your name');
    const emailInput = getByPlaceholderText('Enter your email');
    const createAccountButton = getByText('Create Account');

    fireEvent.changeText(nameInput, 'John Doe');
    fireEvent.changeText(emailInput, 'invalidemail');
    fireEvent.press(createAccountButton);

    await waitFor(() => {
      expect(queryByText('Email is invalid')).toBeTruthy();
    });
  });

  it('calls register with correct information', async () => {
    mockRegister.mockResolvedValue(undefined);

    const {getByPlaceholderText, getByText} = render(
      <RegisterScreen navigation={mockNavigation} />,
    );

    const nameInput = getByPlaceholderText('Enter your name');
    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const createAccountButton = getByText('Create Account');

    fireEvent.changeText(nameInput, 'John Doe');
    fireEvent.changeText(emailInput, 'john@example.com');
    fireEvent.changeText(passwordInput, 'password123');
    fireEvent.press(createAccountButton);

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith(
        'john@example.com',
        'password123',
        'John Doe',
      );
    });
  });

  it('shows alert on registration failure', async () => {
    const mockError = {
      response: {
        data: {
          error: {
            message: 'Email already registered',
          },
        },
      },
    };
    mockRegister.mockRejectedValue(mockError);

    const {getByPlaceholderText, getByText} = render(
      <RegisterScreen navigation={mockNavigation} />,
    );

    const nameInput = getByPlaceholderText('Enter your name');
    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const createAccountButton = getByText('Create Account');

    fireEvent.changeText(nameInput, 'John Doe');
    fireEvent.changeText(emailInput, 'existing@example.com');
    fireEvent.changeText(passwordInput, 'password123');
    fireEvent.press(createAccountButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Registration Failed',
        'Email already registered',
      );
    });
  });

  it('navigates to Login screen when Sign In is pressed', () => {
    const {getByText} = render(<RegisterScreen navigation={mockNavigation} />);

    const signInButton = getByText('Sign In');
    fireEvent.press(signInButton);

    expect(mockNavigation.navigate).toHaveBeenCalledWith('Login');
  });
});
