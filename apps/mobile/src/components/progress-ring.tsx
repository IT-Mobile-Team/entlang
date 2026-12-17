import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

type ProgressRingProps = {
  /** Share of the ring to fill, from 0 to 1. Values outside are clamped. */
  progress: number;
  size?: number;
  strokeWidth?: number;
  /** Content in the middle of the ring, e.g. the step count. */
  children?: ReactNode;
};

/** Circular progress indicator that fills clockwise from the top. */
export function ProgressRing({
  progress,
  size = 90,
  strokeWidth = 9,
  children,
}: ProgressRingProps) {
  const [trackColor, progressColor] = useCSSVariable([
    '--color-entlang-secondary-colour',
    '--color-entlang-primary-colour',
  ]);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = Math.min(Math.max(progress, 0), 1);

  return (
    <View
      className="items-center justify-center"
      style={{ width: size, height: size }}
    >
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={typeof trackColor === 'string' ? trackColor : undefined}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* A round cap would draw a dot at 0 %, so skip the arc then. */}
        {filled > 0 && (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={
              typeof progressColor === 'string' ? progressColor : undefined
            }
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - filled)}
            fill="none"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </Svg>
      {children}
    </View>
  );
}
