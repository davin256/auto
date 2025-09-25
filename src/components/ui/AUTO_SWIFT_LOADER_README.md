# Auto Swift Loader 🚗⚡

A comprehensive, branded loading component system for the Auto Swift application. Provides consistent, beautiful loading experiences across all screens and interactions.

## 🌟 Features

- **5 Loader Variants** - Different presentation styles for various contexts
- **3 Size Options** - Small, medium, and large to fit any use case
- **Branded Design** - Beautiful Auto Swift branding with animated elements
- **Smooth Animations** - React Native Reanimated powered transitions
- **TypeScript Support** - Fully typed for better development experience
- **Preset Configurations** - Pre-built loaders for common scenarios
- **Hook Integration** - Easy programmatic control with useAutoSwiftLoader
- **HOC Support** - Wrap existing components with loading states

## 🎨 Variants

### 1. **Default** (`variant="default"`)
- Standard centered loader for main content areas
- Shows branding and customizable text
- Best for: Main screen loading, data fetching

### 2. **Fullscreen** (`variant="fullscreen"`)
- Covers entire screen with animated background
- Prominent branding and detailed messaging
- Best for: App initialization, major operations

### 3. **Overlay** (`variant="overlay"`)
- Transparent overlay over existing content
- Clean design without branding
- Best for: Form submissions, quick operations

### 4. **Inline** (`variant="inline"`)
- Shows over existing content with backdrop
- Compact design for specific sections
- Best for: List loading, partial page updates

### 5. **Minimal** (`variant="minimal"`)
- Simple horizontal layout with spinner and text
- No branding, very compact
- Best for: Button loading, small components

## 📏 Sizes

- **Small** - Compact size for tight spaces
- **Medium** - Standard size for most use cases
- **Large** - Prominent size for important operations

## 🚀 Quick Start

### Basic Usage

```tsx
import { AutoSwiftLoader } from '@/src/components/ui';

function MyComponent() {
  const [loading, setLoading] = useState(true);

  return (
    <AutoSwiftLoader
      loading={loading}
      variant="overlay"
      text="Loading data..."
    >
      <YourContent />
    </AutoSwiftLoader>
  );
}
```

### Using the Hook

```tsx
import { useAutoSwiftLoader, AutoSwiftLoader } from '@/src/components/ui';

function MyComponent() {
  const loader = useAutoSwiftLoader();

  const handleSubmit = async () => {
    await loader.withLoader(
      () => submitData(),
      { text: 'Submitting...', variant: 'overlay' }
    );
  };

  return (
    <>
      <Button onPress={handleSubmit} title="Submit" />
      <AutoSwiftLoader
        loading={loader.isLoading}
        variant={loader.config.variant}
        text={loader.config.text}
      />
    </>
  );
}
```

### Using Presets

```tsx
import { LoaderPresets } from '@/src/components/ui';

function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <LoaderPresets.Login loading={isLoading}>
      <LoginForm />
    </LoaderPresets.Login>
  );
}
```

## 📚 API Reference

### AutoSwiftLoader Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `loading` | `boolean` | `true` | Controls loader visibility |
| `variant` | `LoaderVariant` | `'default'` | Loader presentation style |
| `size` | `LoaderSize` | `'medium'` | Size of loader elements |
| `text` | `string` | `'Loading...'` | Main loading text |
| `subText` | `string` | `undefined` | Additional descriptive text |
| `showBranding` | `boolean` | `true` | Show Auto Swift branding |
| `showAnimatedBackground` | `boolean` | `false` | Enable animated background |
| `containerStyle` | `StyleProp<ViewStyle>` | `undefined` | Custom container styles |
| `textStyle` | `StyleProp<TextStyle>` | `undefined` | Custom text styles |
| `overlayColor` | `string` | `'rgba(255, 255, 255, 0.95)'` | Overlay background color |
| `children` | `React.ReactNode` | `undefined` | Content to render behind loader |

### useAutoSwiftLoader Hook

```tsx
const {
  // State
  isLoading,
  config,

  // Basic controls
  showLoader,
  hideLoader,
  updateConfig,

  // Convenience methods
  showFullscreenLoader,
  showOverlayLoader,
  showInlineLoader,
  showMinimalLoader,

  // Async wrappers
  withLoader,
  withLoadingStates,
} = useAutoSwiftLoader();
```

## 🎯 Common Use Cases

### 1. **Screen Loading**
```tsx
// For main screen content
<AutoSwiftLoader
  loading={isLoadingData}
  variant="default"
  text="Loading dashboard..."
  showBranding={true}
/>
```

### 2. **Form Submission**
```tsx
// For form submissions
<AutoSwiftLoader
  loading={isSubmitting}
  variant="overlay"
  text="Submitting form..."
>
  <MyForm />
</AutoSwiftLoader>
```

### 3. **Async Operations with States**
```tsx
const loader = useAutoSwiftLoader();

const handleSave = async () => {
  await loader.withLoadingStates(
    () => saveData(),
    {
      loading: 'Saving...',
      success: 'Saved successfully!',
      error: 'Failed to save',
      duration: 2000,
    }
  );
};
```

### 4. **App Initialization**
```tsx
<LoaderPresets.AppInit loading={isInitializing}>
  <App />
</LoaderPresets.AppInit>
```

## 🎨 Customization

### Custom Styles
```tsx
<AutoSwiftLoader
  loading={true}
  containerStyle={{ backgroundColor: 'red' }}
  textStyle={{ color: 'white', fontSize: 18 }}
  text="Custom styled loader"
/>
```

### Custom Animation Background
```tsx
<AutoSwiftLoader
  loading={true}
  variant="fullscreen"
  showAnimatedBackground={true}
  overlayColor="rgba(0, 122, 255, 0.1)"
/>
```

## 🔧 Available Presets

| Preset | Use Case | Variant | Features |
|--------|----------|---------|----------|
| `AppInit` | App startup | Fullscreen | Branding + Animation |
| `Login` | Authentication | Overlay | Clean, no branding |
| `Payment` | Payments | Fullscreen | Secure messaging |
| `Booking` | Service booking | Overlay | Availability messaging |
| `DataLoader` | General data | Default | Standard loading |
| `FormSubmission` | Form posts | Overlay | Quick feedback |
| `ImageUpload` | File uploads | Overlay | Upload progress |
| `MessageSending` | Chat messages | Minimal | Inline feedback |

## 🎭 Advanced Usage

### With HOC
```tsx
import { WithAutoSwiftLoader } from '@/src/components/ui';

<WithAutoSwiftLoader
  loading={isLoading}
  variant="overlay"
  text="Processing..."
>
  <MyContent />
</WithAutoSwiftLoader>
```

### Dynamic Configuration
```tsx
const loader = useAutoSwiftLoader({
  variant: 'fullscreen',
  showBranding: true,
});

// Later update the config
loader.updateConfig({
  text: 'Almost done...',
  subText: 'Just a few more seconds',
});
```

## 🎨 Design System

### Colors
- **Primary Blue**: `#007AFF` (brand color)
- **Secondary Blue**: `#0051D0` (gradient)
- **Text Dark**: `#333333`
- **Text Light**: `#666666`
- **Background**: `#FFFFFF`

### Typography
- **Brand Text**: Bold, letterspaced
- **Loading Text**: Medium weight, readable
- **Sub Text**: Light weight, descriptive

### Animations
- **Rotation**: 2s linear infinite
- **Scale/Pulse**: 1.6s ease in-out
- **Fade**: 300ms ease
- **Wave**: 3s ease in-out

## 📱 Platform Support

- ✅ iOS
- ✅ Android
- ✅ React Native Web (limited animations)

## 🔄 Migration Guide

### From ActivityIndicator
```tsx
// Before
<ActivityIndicator size="large" color="#007AFF" />

// After
<AutoSwiftLoader
  loading={true}
  variant="minimal"
  size="large"
  showBranding={false}
/>
```

### From Custom Loading Components
```tsx
// Before
<View style={styles.loadingContainer}>
  <ActivityIndicator />
  <Text>Loading...</Text>
</View>

// After
<AutoSwiftLoader
  loading={true}
  variant="default"
  text="Loading..."
/>
```

## 🐛 Troubleshooting

### Loader Not Showing
- Ensure `loading={true}`
- Check if content is properly wrapped
- Verify import paths

### Animations Not Working
- Ensure `react-native-reanimated` is properly configured
- Check if running on physical device for better performance

### TypeScript Errors
- Update `@types/react-native` to latest version
- Ensure proper import paths with TypeScript aliases

## 📈 Performance Tips

1. **Use appropriate variants** - Don't use fullscreen for small operations
2. **Minimize re-renders** - Memoize loader configuration objects
3. **Preload assets** - Use appropriate sizes for different screens
4. **Avoid nested loaders** - One loader per operation

## 🤝 Contributing

When adding new presets or features:
1. Follow existing naming conventions
2. Add TypeScript types
3. Update documentation
4. Test on both platforms
5. Consider accessibility

---

*Built with ❤️ for Auto Swift - Making automotive services swift and simple.*