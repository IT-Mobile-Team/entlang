import { Text } from 'react-native';

import { FloatingCard } from '@/components/floating-card';
import { ProgressRing } from '@/components/progress-ring';

type StepGoalCardProps = {
  /** Daily step goal. Without it the card is not shown. */
  goal?: number;
  /** Steps walked today. Without it only the goal is shown, never 0 steps. */
  steps?: number;
};

const formatSteps = (value: number) => value.toLocaleString('en-US');

/** Today's steps towards the daily goal, as in the Figma "Schrittzahl" card. */
export function StepGoalCard({ goal, steps }: StepGoalCardProps) {
  if (goal === undefined || goal <= 0) return null;

  const hasSteps = steps !== undefined;
  const label = hasSteps
    ? `${formatSteps(steps)} of ${formatSteps(goal)} steps`
    : `Step goal: ${formatSteps(goal)} steps`;

  return (
    <FloatingCard
      accessible
      accessibilityLabel={label}
      className="size-[110px] items-center justify-center"
    >
      <ProgressRing progress={hasSteps ? steps / goal : 0}>
        {/* Both lines shrink instead of overlapping the ring with large system fonts. */}
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          className="max-w-[64px] font-comfortaa-bold text-[16.5px] leading-[21px] tracking-[-0.225px] text-entlang-black"
        >
          {formatSteps(hasSteps ? steps : goal)}
        </Text>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          className="max-w-[56px] font-quicksand-medium text-[9px] leading-[12px] tracking-[0.15px] text-entlang-text-muted"
        >
          {hasSteps ? `of ${formatSteps(goal)}` : 'step goal'}
        </Text>
      </ProgressRing>
    </FloatingCard>
  );
}
