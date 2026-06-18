import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Txt } from '@/components/Txt';
import {
  getNextAppointmentForPatient,
  getPatientById,
} from '@/data/store';
import { fa } from '@/i18n/strings';
import { palette, radius, spacing } from '@/theme/tokens';
import { formatToman, toFaDigits } from '@/utils/format';
import { formatJalaliShort, formatTime, toJalali } from '@/utils/jalali';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Txt size="sm" color={palette.inkMuted}>
        {label}
      </Txt>
      <Txt size="sm" weight="medium">
        {value}
      </Txt>
    </View>
  );
}

export default function PatientDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const patient = useMemo(() => (id ? getPatientById(id) : undefined), [id]);
  const nextAppointment = useMemo(
    () => (patient ? getNextAppointmentForPatient(patient.id) : undefined),
    [patient],
  );

  const currentJalaliYear = toJalali(new Date()).jy;

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.navbar}>
        <Pressable hitSlop={10} onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-forward" size={24} color={palette.ink} />
          <Txt size="sm">{fa.common.back}</Txt>
        </Pressable>
      </View>

      {!patient ? (
        <EmptyState icon="alert-circle-outline" title={fa.patientDetail.notFound} />
      ) : (
        <View style={styles.content}>
          <View style={styles.hero}>
            <View style={styles.avatar}>
              <Txt weight="bold" size="xl" color={palette.primary}>
                {patient.firstName.charAt(0)}
              </Txt>
            </View>
            <Txt weight="bold" size="xl">
              {patient.firstName} {patient.lastName}
            </Txt>
            <Txt size="sm" color={palette.inkMuted}>
              {fa.patients.fileNumber} {toFaDigits(patient.fileNumber)}
            </Txt>
          </View>

          <Card>
            <Txt weight="bold" size="md" style={styles.cardTitle}>
              {fa.patientDetail.contact}
            </Txt>
            <InfoRow label={fa.patientDetail.mobile} value={toFaDigits(patient.mobile)} />
            <InfoRow label={fa.patientDetail.nationalCode} value={toFaDigits(patient.nationalCode)} />
            <InfoRow
              label={fa.patientDetail.age}
              value={`${toFaDigits(currentJalaliYear - patient.birthYearJalali)} سال`}
            />
          </Card>

          <Card>
            <Txt weight="bold" size="md" style={styles.cardTitle}>
              {fa.patientDetail.overview}
            </Txt>
            <InfoRow
              label={fa.patientDetail.balance}
              value={patient.balanceDue > 0 ? formatToman(patient.balanceDue) : '۰ تومان'}
            />
            <InfoRow
              label={fa.patientDetail.nextAppointment}
              value={
                nextAppointment
                  ? `${formatJalaliShort(new Date(nextAppointment.startAt))} - ${formatTime(
                      new Date(nextAppointment.startAt),
                    )}`
                  : fa.patientDetail.noNextAppointment
              }
            />
          </Card>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.background,
  },
  navbar: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  backBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-end',
  },
  content: {
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  hero: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: palette.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    marginBottom: spacing.sm,
  },
  infoRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
});
