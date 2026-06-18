import { useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Txt } from '@/components/Txt';
import { EmptyState } from '@/components/EmptyState';
import { getAppointmentsForDay, type AppointmentWithPatient } from '@/data/store';
import type { AppointmentStatus } from '@/domain/types';
import { fa } from '@/i18n/strings';
import { palette, radius, spacing } from '@/theme/tokens';
import { formatJalaliWithWeekday, formatTime } from '@/utils/jalali';
import { toFaDigits } from '@/utils/format';

const STATUS_LABEL: Record<AppointmentStatus, string> = {
  scheduled: 'ثبت‌شده',
  confirmed: 'تأییدشده',
  checked_in: 'پذیرش',
  in_chair: 'روی یونیت',
  done: 'انجام‌شده',
  cancelled: 'لغوشده',
};

const STATUS_TINT: Record<AppointmentStatus, { fg: string; bg: string }> = {
  scheduled: { fg: palette.inkMuted, bg: palette.surfaceMuted },
  confirmed: { fg: palette.info, bg: palette.infoSoft },
  checked_in: { fg: palette.warning, bg: palette.warningSoft },
  in_chair: { fg: palette.success, bg: palette.successSoft },
  done: { fg: palette.success, bg: palette.successSoft },
  cancelled: { fg: palette.danger, bg: palette.dangerSoft },
};

function AppointmentRow({ item, onPress }: { item: AppointmentWithPatient; onPress: () => void }) {
  const { appointment, patient } = item;
  const tint = STATUS_TINT[appointment.status];
  return (
    <View style={styles.row}>
      <View style={styles.timeCol}>
        <Txt weight="bold" size="md" color={palette.primary}>
          {formatTime(new Date(appointment.startAt))}
        </Txt>
        <Txt size="xs" color={palette.inkFaint}>
          {toFaDigits(appointment.durationMinutes)} دقیقه
        </Txt>
      </View>
      <View style={styles.body}>
        <Txt weight="medium" size="md" onPress={onPress}>
          {patient ? `${patient.firstName} ${patient.lastName}` : '—'}
        </Txt>
        <Txt size="xs" color={palette.inkMuted}>
          {appointment.reason} · {appointment.doctorName}
        </Txt>
      </View>
      <View style={[styles.badge, { backgroundColor: tint.bg }]}>
        <Txt size="xs" weight="medium" color={tint.fg}>
          {STATUS_LABEL[appointment.status]}
        </Txt>
      </View>
    </View>
  );
}

export default function ScheduleScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const now = useMemo(() => new Date(), []);
  const appointments = useMemo(() => getAppointmentsForDay(now), [now]);

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.header}>
        <Txt weight="bold" size="xl">
          {fa.schedule.title}
        </Txt>
        <Txt size="sm" color={palette.primary}>
          {fa.schedule.today} · {formatJalaliWithWeekday(now)}
        </Txt>
      </View>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.appointment.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <AppointmentRow
            item={item}
            onPress={() =>
              item.patient ? router.push(`/patient/${item.patient.id}`) : undefined
            }
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon="calendar-outline"
            title={fa.schedule.emptyTitle}
            body={fa.schedule.emptyBody}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    gap: spacing.xs,
    paddingBottom: spacing.md,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: palette.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.border,
  },
  timeCol: {
    alignItems: 'center',
    minWidth: 56,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  separator: {
    height: spacing.sm,
  },
});
