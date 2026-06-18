import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Card } from '@/components/Card';
import { StatCard } from '@/components/StatCard';
import { SectionHeader } from '@/components/SectionHeader';
import { AlertRow } from '@/components/AlertRow';
import { HealthBar } from '@/components/HealthBar';
import { Txt } from '@/components/Txt';
import { getDashboardSummary } from '@/data/store';
import { fa } from '@/i18n/strings';
import { palette, spacing } from '@/theme/tokens';
import { formatCount, formatTomanCompact } from '@/utils/format';
import { formatJalaliWithWeekday } from '@/utils/jalali';

function greeting(date: Date): string {
  const h = date.getHours();
  if (h < 12) return fa.dashboard.greetingMorning;
  if (h < 16) return fa.dashboard.greetingAfternoon;
  if (h < 20) return fa.dashboard.greetingEvening;
  return fa.dashboard.greetingNight;
}

export default function DashboardScreen() {
  const router = useRouter();
  const now = useMemo(() => new Date(), []);
  const summary = useMemo(() => getDashboardSummary(now), [now]);

  return (
    <Screen>
      <View style={styles.header}>
        <Txt size="sm" color={palette.inkMuted}>
          {greeting(now)} 👋
        </Txt>
        <Txt weight="bold" size="xl">
          {fa.appName}
        </Txt>
        <Txt size="sm" color={palette.primary}>
          {fa.dashboard.todayIs} {formatJalaliWithWeekday(now)}
        </Txt>
      </View>

      <SectionHeader title={fa.dashboard.sectionToday} />
      <View style={styles.grid}>
        <StatCard
          label={fa.dashboard.appointmentsToday}
          value={formatCount(summary.appointmentsToday)}
          icon="calendar"
          tint={palette.primary}
          tintSoft={palette.primarySoft}
          onPress={() => router.push('/schedule')}
        />
        <StatCard
          label={fa.dashboard.newPatientsToday}
          value={formatCount(summary.newPatientsToday)}
          icon="person-add"
          tint={palette.info}
          tintSoft={palette.infoSoft}
          onPress={() => router.push('/patients')}
        />
        <StatCard
          label={fa.dashboard.inTreatment}
          value={formatCount(summary.inTreatment)}
          icon="medkit"
          tint={palette.success}
          tintSoft={palette.successSoft}
          onPress={() => router.push('/patients')}
        />
        <StatCard
          label={fa.dashboard.waitlist}
          value={formatCount(summary.waitlist)}
          icon="time"
          tint={palette.warning}
          tintSoft={palette.warningSoft}
          onPress={() => router.push('/schedule')}
        />
      </View>

      <SectionHeader title={fa.dashboard.sectionFinance} />
      <View style={styles.grid}>
        <StatCard
          label={fa.dashboard.todayIncome}
          value={formatTomanCompact(summary.todayIncome)}
          caption={fa.common.currencyUnit}
          icon="cash"
          tint={palette.success}
          tintSoft={palette.successSoft}
          onPress={() => router.push('/finance')}
        />
        <StatCard
          label={fa.dashboard.outstandingDebt}
          value={formatTomanCompact(summary.outstandingDebt)}
          caption={fa.common.currencyUnit}
          icon="trending-down"
          tint={palette.danger}
          tintSoft={palette.dangerSoft}
          onPress={() => router.push('/finance')}
        />
        <StatCard
          label={fa.dashboard.chequesDue}
          value={formatCount(summary.chequesDueSoon)}
          icon="document-text"
          tint={palette.info}
          tintSoft={palette.infoSoft}
          onPress={() => router.push('/finance')}
        />
        <StatCard
          label={fa.dashboard.overdueInstallments}
          value={formatCount(summary.overdueInstallments)}
          icon="alert-circle"
          tint={palette.warning}
          tintSoft={palette.warningSoft}
          onPress={() => router.push('/finance')}
        />
      </View>

      <Card>
        <HealthBar label={fa.dashboard.clinicHealth} score={summary.healthScore} />
      </Card>

      <SectionHeader title={fa.dashboard.sectionAlerts} />
      <Card>
        {summary.alerts.length === 0 ? (
          <Txt size="sm" color={palette.inkMuted} align="center">
            {fa.dashboard.noAlerts}
          </Txt>
        ) : (
          summary.alerts.map((alert, idx) => (
            <View key={alert.id}>
              {idx > 0 ? <View style={styles.divider} /> : null}
              <AlertRow
                severity={alert.severity}
                title={alert.title}
                detail={alert.detail}
              />
            </View>
          ))
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
  },
  grid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: palette.border,
  },
});
