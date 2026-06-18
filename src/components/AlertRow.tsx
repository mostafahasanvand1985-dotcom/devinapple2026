import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { palette, radius, spacing } from '@/theme/tokens';
import type { AlertSeverity } from '@/domain/types';
import { Txt } from './Txt';

interface Props {
  severity: AlertSeverity;
  title: string;
  detail: string;
}

const STYLE: Record<
  AlertSeverity,
  { tint: string; soft: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  danger: { tint: palette.danger, soft: palette.dangerSoft, icon: 'alert-circle' },
  warning: { tint: palette.warning, soft: palette.warningSoft, icon: 'warning' },
  info: { tint: palette.info, soft: palette.infoSoft, icon: 'information-circle' },
};

export function AlertRow({ severity, title, detail }: Props) {
  const s = STYLE[severity];
  return (
    <View style={styles.row}>
      <View style={[styles.iconWrap, { backgroundColor: s.soft }]}>
        <Ionicons name={s.icon} size={18} color={s.tint} />
      </View>
      <View style={styles.body}>
        <Txt weight="medium" size="sm">
          {title}
        </Txt>
        <Txt size="xs" color={palette.inkMuted}>
          {detail}
        </Txt>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
  },
});
