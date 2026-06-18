import { Pressable, StyleSheet, View } from 'react-native';
import { palette, spacing } from '@/theme/tokens';
import { Txt } from './Txt';

interface Props {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, actionLabel, onAction }: Props) {
  return (
    <View style={styles.row}>
      <Txt weight="bold" size="lg">
        {title}
      </Txt>
      {actionLabel && onAction ? (
        <Pressable hitSlop={8} onPress={onAction}>
          <Txt weight="medium" size="sm" color={palette.primary}>
            {actionLabel}
          </Txt>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
});
