import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Card } from '@/components/Card';
import { Txt } from '@/components/Txt';
import { fa } from '@/i18n/strings';
import { palette, radius, spacing } from '@/theme/tokens';

interface ItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
}

function Item({ icon, label, value }: ItemProps) {
  return (
    <View style={styles.item}>
      <View style={styles.itemStart}>
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={18} color={palette.primary} />
        </View>
        <Txt weight="medium" size="md">
          {label}
        </Txt>
      </View>
      {value ? (
        <Txt size="sm" color={palette.inkMuted}>
          {value}
        </Txt>
      ) : (
        <Ionicons name="chevron-back" size={18} color={palette.inkFaint} />
      )}
    </View>
  );
}

export default function MoreScreen() {
  return (
    <Screen>
      <Txt weight="bold" size="xl">
        {fa.more.title}
      </Txt>

      <Card style={styles.card}>
        <Item icon="settings-outline" label={fa.more.settings} />
        <View style={styles.divider} />
        <Item icon="shield-checkmark-outline" label={fa.more.roles} />
        <View style={styles.divider} />
        <Item icon="cloud-upload-outline" label={fa.more.backup} />
      </Card>

      <Card style={styles.card}>
        <Item icon="information-circle-outline" label={fa.more.about} value={fa.appTagline} />
        <View style={styles.divider} />
        <Item icon="pricetag-outline" label={fa.more.version} value="۰٫۱٫۰" />
        <View style={styles.divider} />
        <Item icon="construct-outline" label={fa.more.phase} value={fa.more.phaseValue} />
      </Card>

      <Txt size="xs" color={palette.inkFaint} align="center">
        {fa.more.dataNote}
      </Txt>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 0,
    paddingVertical: spacing.xs,
  },
  item: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  itemStart: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: palette.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: palette.border,
  },
});
