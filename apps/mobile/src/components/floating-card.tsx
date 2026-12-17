import { View, type ViewProps } from 'react-native';

/** White rounded card with the Figma card shadow, for content over the map. */
export function FloatingCard({ className, ...props }: ViewProps) {
  return (
    <View
      {...props}
      className={`rounded-[22px] bg-entlang-paper shadow-entlang-card ${className ?? ''}`}
    />
  );
}
