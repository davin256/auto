import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import {
  AutoSwiftLoader,
  useAutoSwiftLoader,
  LoaderPresets,
  WithAutoSwiftLoader,
} from '@/src/components/ui';

/**
 * Example showing how to integrate Auto Swift Loader into existing screens
 * This demonstrates replacing existing loading patterns with the new loader
 */

// Mock API functions
const mockApi = {
  login: (email: string, password: string): Promise<{ success: boolean }> =>
    new Promise<{ success: boolean }>(resolve => setTimeout(() => resolve({ success: true }), 2000)),

  loadUserData: (): Promise<{ user: { name: string } }> =>
    new Promise<{ user: { name: string } }>(resolve => setTimeout(() => resolve({ user: { name: 'John Doe' } }), 1500)),

  submitForm: (data: any): Promise<{ success: boolean }> =>
    new Promise<{ success: boolean }>(resolve => setTimeout(() => resolve({ success: true }), 3000)),

  uploadImage: (): Promise<{ url: string }> =>
    new Promise<{ url: string }>(resolve => setTimeout(() => resolve({ url: 'image.jpg' }), 2500)),
};

export default function LoaderIntegrationExample() {
  const [screenState, setScreenState] = useState<'init' | 'login' | 'dashboard'>('init');
  const [userData, setUserData] = useState<any>(null);

  // Different ways to use loaders
  const [simpleLoading, setSimpleLoading] = useState(false);
  const [overlayLoading, setOverlayLoading] = useState(false);

  const loader = useAutoSwiftLoader();

  // App initialization
  useEffect(() => {
    const initializeApp = async () => {
      // This would typically check auth state, load initial data, etc.
      await new Promise(resolve => setTimeout(resolve, 3000));
      setScreenState('login');
    };

    initializeApp();
  }, []);

  // Example 1: Simple loading state replacement
  const handleSimpleOperation = async () => {
    setSimpleLoading(true);
    try {
      await mockApi.loadUserData();
      Alert.alert('Success', 'Data loaded successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to load data');
    } finally {
      setSimpleLoading(false);
    }
  };

  // Example 2: Overlay loading for form submission
  const handleFormSubmission = async () => {
    setOverlayLoading(true);
    try {
      await mockApi.submitForm({ test: 'data' });
      Alert.alert('Success', 'Form submitted successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to submit form');
    } finally {
      setOverlayLoading(false);
    }
  };

  // Example 3: Hook-based loading with loading states
  const handleAdvancedOperation = async () => {
    try {
      await loader.withLoadingStates(
        () => mockApi.uploadImage(),
        {
          loading: 'Uploading image...',
          success: 'Upload completed!',
          error: 'Upload failed!',
          duration: 2000,
        }
      );
    } catch (error) {
      console.log('Upload error:', error);
    }
  };

  // Example 4: Login with preset loader
  const handleLogin = async () => {
    setSimpleLoading(true);
    try {
      const result = await mockApi.login('test@example.com', 'password');
      if (result.success) {
        const userData = await mockApi.loadUserData();
        setUserData(userData);
        setScreenState('dashboard');
      }
    } catch (error) {
      Alert.alert('Error', 'Login failed');
    } finally {
      setSimpleLoading(false);
    }
  };

  // App Initialization Screen
  if (screenState === 'init') {
    return (
      <LoaderPresets.AppInit loading={true}>
        <View />
      </LoaderPresets.AppInit>
    );
  }

  // Login Screen
  if (screenState === 'login') {
    return (
      <SafeAreaView style={styles.container}>
        <LoaderPresets.Login loading={simpleLoading}>
          <View style={styles.loginContainer}>
            <Text style={styles.title}>Welcome to Auto Swift</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>

            <View style={styles.form}>
              <View style={styles.inputPlaceholder}>
                <Text>Email Input</Text>
              </View>
              <View style={styles.inputPlaceholder}>
                <Text>Password Input</Text>
              </View>

              <TouchableOpacity
                style={styles.loginButton}
                onPress={handleLogin}
                disabled={simpleLoading}
              >
                <Text style={styles.buttonText}>
                  {simpleLoading ? 'Signing in...' : 'Sign In'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </LoaderPresets.Login>
      </SafeAreaView>
    );
  }

  // Dashboard Screen
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome back!</Text>
        <Text style={styles.userText}>{userData?.user?.name || 'User'}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Loading Examples</Text>

        {/* Example 1: Simple Loading State */}
        <View style={styles.exampleSection}>
          <Text style={styles.exampleTitle}>1. Simple Loading Replacement</Text>
          <Text style={styles.exampleDescription}>
            Replace basic ActivityIndicator with Auto Swift Loader
          </Text>

          <TouchableOpacity
            style={styles.exampleButton}
            onPress={handleSimpleOperation}
            disabled={simpleLoading}
          >
            <Text style={styles.buttonText}>Load Data</Text>
          </TouchableOpacity>

          {/* Simple loader - replaces ActivityIndicator */}
          {simpleLoading && (
            <AutoSwiftLoader
              loading={true}
              variant="minimal"
              text="Loading data..."
              size="small"
            />
          )}
        </View>

        {/* Example 2: Overlay Loading */}
        <WithAutoSwiftLoader
          loading={overlayLoading}
          variant="overlay"
          text="Submitting form..."
          subText="Please wait while we process your request"
        >
          <View style={styles.exampleSection}>
            <Text style={styles.exampleTitle}>2. Overlay Loading</Text>
            <Text style={styles.exampleDescription}>
              Show loading overlay over existing content
            </Text>

            <TouchableOpacity
              style={styles.exampleButton}
              onPress={handleFormSubmission}
            >
              <Text style={styles.buttonText}>Submit Form</Text>
            </TouchableOpacity>

            <View style={styles.mockForm}>
              <Text>Mock form content here...</Text>
              <Text>Input fields, checkboxes, etc.</Text>
            </View>
          </View>
        </WithAutoSwiftLoader>

        {/* Example 3: Hook-based Loading */}
        <View style={styles.exampleSection}>
          <Text style={styles.exampleTitle}>3. Hook-based Loading</Text>
          <Text style={styles.exampleDescription}>
            Programmatic control with loading state messages
          </Text>

          <TouchableOpacity
            style={styles.exampleButton}
            onPress={handleAdvancedOperation}
          >
            <Text style={styles.buttonText}>Upload Image</Text>
          </TouchableOpacity>
        </View>

        {/* Hook loader */}
        <AutoSwiftLoader
          loading={loader.isLoading}
          variant={loader.config.variant || 'overlay'}
          text={loader.config.text}
          subText={loader.config.subText}
          showBranding={loader.config.showBranding}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            All loaders are consistent with Auto Swift branding and provide smooth animations
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loginContainer: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 32,
  },
  form: {
    gap: 16,
  },
  inputPlaceholder: {
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E1E1E1',
  },
  loginButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  header: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E1E1',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
  },
  userText: {
    fontSize: 16,
    color: '#666666',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 24,
  },
  exampleSection: {
    marginBottom: 32,
    padding: 20,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E1E1',
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  exampleDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
    lineHeight: 20,
  },
  exampleButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  mockForm: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D0D0D0',
  },
  footer: {
    padding: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 18,
  },
});
