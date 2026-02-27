import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {LoginScreen} from '../src/screens/LoginScreen';
import {useAuthStore} from '../src/stores/authStore';
import {Alert} from 'react-native';

// Mock the auth store
jest.mock('../src/stores/authStore');
jest.spyOn(Alert, 'alert');

describe('LoginScreen', () => {
  const mockLogin = jest.fn();
  const mockNavigation = {
    navigate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthStore as unknown as jest.Mock).mockReturnValue({
      login: mockLogin,
      loading: false,
    });
  });

  it('renders correctly', () => {
    const {getByPlaceholderText, getByText} = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    expect(getByText('Login')).toBeTruthy();
    expect(getByPlaceholderText('Enter your email')).toBeTruthy();
    expect(getByPlaceholderText('Enter your password')).toBeTruthy();
    expect(getByText('Sign In')).toBeTruthy();
  });

  it('shows validation errors for empty fields', async () => {
    const {getByText, queryByText} = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    const signInButton = getByText('Sign In');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(queryByText('Email is required')).toBeTruthy();
      expect(queryByText('Password is required')).toBeTruthy();
    });
  });

  it('shows validation error for invalid email', async () => {
    const {getByPlaceholderText, getByText, queryByText} = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    const emailInput = getByPlaceholderText('Enter your email');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'invalidemail');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(queryByText('Email is invalid')).toBeTruthy();
    });
  });

  it('shows validation error for short password', async () => {
    const {getByPlaceholderText, getByText, queryByText} = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, '123');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(
        queryByText('Password must be at least 6 characters'),
      ).toBeTruthy();
    });
  });

  it('calls login with correct credentials', async () => {
    mockLogin.mockResolvedValue(undefined);

    const {getByPlaceholderText, getByText} = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'password123');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });

  it('shows alert on login failure', async () => {
    const mockError = {
      response: {
        data: {
          error: {
            message: 'Invalid credentials',
          },
        },
      },
    };
    mockLogin.mockRejectedValue(mockError);

    const {getByPlaceholderText, getByText} = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'wrongpassword');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Login Failed',
        'Invalid credentials',
      );
    });
  });

  it('navigates to Register screen when Create Account is pressed', () => {
    const {getByText} = render(<LoginScreen navigation={mockNavigation} />);

    const createAccountButton = getByText('Create Account');
    fireEvent.press(createAccountButton);

    expect(mockNavigation.navigate).toHaveBeenCalledWith('Register');
  });

  it('toggles password visibility', () => {
    const {getByText, getByPlaceholderText} = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    const passwordInput = getByPlaceholderText('Enter your password');
    const showPasswordButton = getByText('Show Password');

    expect(passwordInput.props.secureTextEntry).toBe(true);

    fireEvent.press(showPasswordButton);
    expect(passwordInput.props.secureTextEntry).toBe(false);

    fireEvent.press(getByText('Hide Password'));
    expect(passwordInput.props.secureTextEntry).toBe(true);
  });
});
