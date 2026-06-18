import { StyleSheet, View } from 'react-native';
import { palette, radius, spacing } from '@/theme/tokens';
import { toFaDigits } from '@/utils/format';
import { Txt } from './Txt';

interface Props {
  label: string;
  score: number; // 0..100
}

function colorFor(score: number): string {
  if (score >= 80) return palette.success;
  if (score >= 55) return palette.warning;
  return palette.danger;
}

export function HealthBar({ label, score }: Props) {
  const tint = colorFor(score);
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Txt weight="medium" size="sm">
          {label}
        </Txt>
        <Txt weight="bold" size="md" color={tint}>
          {toFaDigits(score)}٪
        </Txt>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${score}%`, backgroundColor: tint }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: palette.surfaceMuted,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
  },
});
