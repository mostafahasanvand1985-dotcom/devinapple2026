import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Txt } from '@/components/Txt';
import { EmptyState } from '@/components/EmptyState';
import { searchPatients } from '@/data/store';
import type { Patient, PatientStatus } from '@/domain/types';
import { fa } from '@/i18n/strings';
import { fontFamily, palette, radius, spacing } from '@/theme/tokens';
import { formatToman, toFaDigits } from '@/utils/format';

const STATUS_LABEL: Record<PatientStatus, string> = {
  active: fa.patients.statusActive,
  in_treatment: fa.patients.statusInTreatment,
  archived: fa.patients.statusArchived,
};

const STATUS_TINT: Record<PatientStatus, { fg: string; bg: string }> = {
  active: { fg: palette.info, bg: palette.infoSoft },
  in_treatment: { fg: palette.success, bg: palette.successSoft },
  archived: { fg: palette.inkFaint, bg: palette.surfaceMuted },
};

function PatientRow({ patient, onPress }: { patient: Patient; onPress: () => void }) {
  const tint = STATUS_TINT[patient.status];
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed ? styles.rowPressed : null]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={styles.avatar}>
        <Txt weight="bold" color={palette.primary}>
          {patient.firstName.charAt(0)}
        </Txt>
      </View>
      <View style={styles.rowBody}>
        <Txt weight="medium" size="md">
          {patient.firstName} {patient.lastName}
        </Txt>
        <Txt size="xs" color={palette.inkMuted}>
          {fa.patients.fileNumber} {toFaDigits(patient.fileNumber)} · {toFaDigits(patient.mobile)}
        </Txt>
        {patient.balanceDue > 0 ? (
          <Txt size="xs" color={palette.danger}>
            {fa.patients.balanceDue}: {formatToman(patient.balanceDue)}
          </Txt>
        ) : null}
      </View>
      <View style={[styles.badge, { backgroundColor: tint.bg }]}>
        <Txt size="xs" weight="medium" color={tint.fg}>
          {STATUS_LABEL[patient.status]}
        </Txt>
      </View>
    </Pressable>
  );
}

export default function PatientsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchPatients(query), [query]);

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.header}>
        <Txt weight="bold" size="xl">
          {fa.patients.title}
        </Txt>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={palette.inkFaint} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={fa.patients.searchPlaceholder}
            placeholderTextColor={palette.inkFaint}
            style={styles.searchInput}
            textAlign="right"
          />
        </View>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <PatientRow patient={item} onPress={() => router.push(`/patient/${item.id}`)} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon="people-outline"
            title={query ? fa.patients.noResults : fa.patients.empty}
          />
        }
        keyboardShouldPersistTaps="handled"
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
    gap: spacing.md,
    paddingBottom: spacing.md,
  },
  searchBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: palette.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 46,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.border,
  },
  searchInput: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: palette.ink,
    writingDirection: 'rtl',
    height: '100%',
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
  rowPressed: {
    opacity: 0.7,
  },
  rowBody: {
    flex: 1,
    gap: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: palette.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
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
