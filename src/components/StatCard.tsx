import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { palette, radius, shadow, spacing } from '@/theme/tokens';
import { Txt } from './Txt';

interface Props {
  label: string;
  value: string;
  caption?: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  tintSoft: string;
  onPress?: () => void;
}

export function StatCard({
  label,
  value,
  caption,
  icon,
  tint,
  tintSoft,
  onPress,
}: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && onPress ? styles.pressed : null]}
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${label}: ${value}`}
    >
      <View style={styles.headerRow}>
        <View style={[styles.iconWrap, { backgroundColor: tintSoft }]}>
          <Ionicons name={icon} size={20} color={tint} />
        </View>
        {onPress ? (
          <Ionicons name="chevron-back" size={16} color={palette.inkFaint} />
        ) : null}
      </View>
      <Txt weight="bold" size="xxl" color={palette.ink}>
        {value}
      </Txt>
      <Txt size="sm" color={palette.inkMuted}>
        {label}
      </Txt>
      {caption ? (
        <Txt size="xs" color={palette.inkFaint}>
          {caption}
        </Txt>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '46%',
    backgroundColor: palette.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.xs,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.border,
    ...shadow.card,
  },
  pressed: {
    opacity: 0.7,
  },
  headerRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
