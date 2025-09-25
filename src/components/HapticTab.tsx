import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
// Haptics optional: skip if not available to avoid runtime/type issues

export function HapticTab(props: BottomTabBarButtonProps) {
  return (
    <PlatformPressable
      {...props}
      onPressIn={(ev) => {
        // Intentionally no-op haptic to avoid dependency on expo-haptics
        props.onPressIn?.(ev);
      }}
    />
  );
}
