import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { AutoSwiftLoader } from '@/src/components/ui/AutoSwiftLoader';
import { useAutoSwiftLoader } from '@/src/hooks/useAutoSwiftLoader';
import { WithAutoSwiftLoader } from '@/src/components/ui/WithAutoSwiftLoader';
import { LoaderPresets } from '@/src/components/ui/LoaderPresets';

/**
 * Example screen demonstrating all Auto Swift Loader variants and usage patterns
 * This file serves as documentation and testing for the loader components
 */
export default function AutoSwiftLoaderExamples() {
  const [demoStates, setDemoStates] = useState({
    basic: false,
    fullscreen: false,
    overlay: false,
    inline: false,
    minimal: false,
    preset: false,
  });

  const loader = useAutoSwiftLoader();

  const toggleLoader = (type: keyof typeof demoStates) => {
    setDemoStates(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const simulateAsyncOperation = async () => {
    await loader.withLoadingStates(
      () => new Promise(resolve => setTimeout(resolve, 3000)),
      {
        loading: 'Processing...',
        success: 'Completed successfully!',
        duration: 2000,
      }
    );
  };

  const ExampleSection: React.FC<{
    title: string;
    description: string;
    children: React.ReactNode;
  }> = ({ title, description, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionDescription}>{description}</Text>
      {children}
    </View>
  );

  const DemoButton: React.FC<{
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
  }> = ({ title, onPress, variant = 'primary' }) => (
    <TouchableOpacity
      style={[styles.demoButton, variant === 'secondary' && styles.secondaryButton]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, variant === 'secondary' && styles.secondaryButtonText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Auto Swift Loader</Text>
          <Text style={styles.subtitle}>Comprehensive Loading Components</Text>
        </View>

        {/* Basic Usage */}
        <ExampleSection
          title="1. Basic Loader Variants"
          description="Different presentation styles for various use cases"
        >
          <View style={styles.buttonGrid}>
            <DemoButton
              title="Default Loader"
              onPress={() => toggleLoader('basic')}
            />
            <DemoButton
              title="Fullscreen Loader"
              onPress={() => toggleLoader('fullscreen')}
            />
            <DemoButton
              title="Overlay Loader"
              onPress={() => toggleLoader('overlay')}
            />
            <DemoButton
              title="Inline Loader"
              onPress={() => toggleLoader('inline')}
            />
          </View>

          {/* Demo loaders */}
          <AutoSwiftLoader
            loading={demoStates.basic}
            variant="default"
            text="Default loading state"
            showBranding={true}
          />

          <AutoSwiftLoader
            loading={demoStates.fullscreen}
            variant="fullscreen"
            text="Full screen loading"
            subText="Please wait while we load everything"
            showBranding={true}
            showAnimatedBackground={true}
          />

          <WithAutoSwiftLoader
            loading={demoStates.overlay}
            variant="overlay"
            text="Overlay loading"
          >
            <View style={styles.exampleContent}>
              <Text>This content is shown behind the overlay</Text>
            </View>
          </WithAutoSwiftLoader>

          <WithAutoSwiftLoader
            loading={demoStates.inline}
            variant="inline"
            text="Loading inline..."
            size="small"
          >
            <View style={styles.exampleContent}>
              <Text>Content with inline loader overlay</Text>
            </View>
          </WithAutoSwiftLoader>
        </ExampleSection>

        {/* Hook Usage */}
        <ExampleSection
          title="2. useAutoSwiftLoader Hook"
          description="Programmatic control with convenience methods"
        >
          <View style={styles.buttonGrid}>
            <DemoButton
              title="Show Hook Loader"
              onPress={() => loader.showFullscreenLoader('Hook loader', 'Controlled via hook')}
            />
            <DemoButton
              title="Hide Loader"
              onPress={() => loader.hideLoader()}
              variant="secondary"
            />
            <DemoButton
              title="With Loading States"
              onPress={simulateAsyncOperation}
            />
          </View>

          <AutoSwiftLoader
            loading={loader.isLoading}
            variant={loader.config.variant}
            size={loader.config.size}
            text={loader.config.text}
            subText={loader.config.subText}
            showBranding={loader.config.showBranding}
            showAnimatedBackground={loader.config.showAnimatedBackground}
          />
        </ExampleSection>

        {/* Preset Loaders */}
        <ExampleSection
          title="3. Preset Loaders"
          description="Pre-configured loaders for common scenarios"
        >
          <View style={styles.buttonGrid}>
            <DemoButton
              title="Login Preset"
              onPress={() => toggleLoader('preset')}
            />
            <DemoButton
              title="Payment Preset"
              onPress={() => setDemoStates(prev => ({ ...prev, preset: !prev.preset }))}
            />
          </View>

          <LoaderPresets.Login loading={demoStates.preset}>
            <View style={styles.exampleContent}>
              <Text>Login form would be here</Text>
            </View>
          </LoaderPresets.Login>
        </ExampleSection>

        {/* Size Variations */}
        <ExampleSection
          title="4. Size Variations"
          description="Different sizes for different contexts"
        >
          <View style={styles.sizeDemo}>
            <View style={styles.sizeDemoItem}>
              <Text style={styles.sizeDemoLabel}>Small</Text>
              <AutoSwiftLoader
                loading={true}
                variant="minimal"
                size="small"
                text="Small"
              />
            </View>
            <View style={styles.sizeDemoItem}>
              <Text style={styles.sizeDemoLabel}>Medium</Text>
              <AutoSwiftLoader
                loading={true}
                variant="minimal"
                size="medium"
                text="Medium"
              />
            </View>
            <View style={styles.sizeDemoItem}>
              <Text style={styles.sizeDemoLabel}>Large</Text>
              <AutoSwiftLoader
                loading={true}
                variant="minimal"
                size="large"
                text="Large"
              />
            </View>
          </View>
        </ExampleSection>

        {/* Usage Examples Code */}
        <ExampleSection
          title="5. Usage Examples"
          description="Code examples for implementing in your components"
        >
          <View style={styles.codeExample}>
            <Text style={styles.codeTitle}>Basic Usage:</Text>
            <Text style={styles.codeText}>
              {`<AutoSwiftLoader
  loading={isLoading}
  variant="overlay"
  text="Loading data..."
/>`}
            </Text>
          </View>

          <View style={styles.codeExample}>
            <Text style={styles.codeTitle}>With Hook:</Text>
            <Text style={styles.codeText}>
              {`const loader = useAutoSwiftLoader();

const handleSubmit = async () => {
  await loader.withLoader(
    () => submitForm(),
    { text: 'Submitting...' }
  );
};`}
            </Text>
          </View>

          <View style={styles.codeExample}>
            <Text style={styles.codeTitle}>With Preset:</Text>
            <Text style={styles.codeText}>
              {`<LoaderPresets.Payment loading={isPaymentLoading}>
  <PaymentForm />
</LoaderPresets.Payment>`}
            </Text>
          </View>
        </ExampleSection>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Auto Swift Loader provides consistent loading experiences across your app
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E1E1E1',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
  },
  section: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
    lineHeight: 20,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  demoButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 120,
  },
  secondaryButton: {
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#D0D0D0',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 14,
  },
  secondaryButtonText: {
    color: '#333333',
  },
  exampleContent: {
    padding: 40,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    alignItems: 'center',
    minHeight: 100,
    justifyContent: 'center',
  },
  sizeDemo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
  },
  sizeDemoItem: {
    alignItems: 'center',
  },
  sizeDemoLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 8,
    fontWeight: '500',
  },
  codeExample: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  codeText: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#666666',
    lineHeight: 16,
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});