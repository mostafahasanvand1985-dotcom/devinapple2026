import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Card } from '@/components/Card';
import { SectionHeader } from '@/components/SectionHeader';
import { StatCard } from '@/components/StatCard';
import { Txt } from '@/components/Txt';
import { getFinanceSummary, getPatientById } from '@/data/store';
import type { ChequeStatus, InstallmentStatus } from '@/domain/types';
import { fa } from '@/i18n/strings';
import { palette, spacing } from '@/theme/tokens';
import { formatToman, formatTomanCompact, toFaDigits } from '@/utils/format';
import { formatJalaliShort } from '@/utils/jalali';

const CHEQUE_LABEL: Record<ChequeStatus, string> = {
  registered: 'ثبت‌شده',
  due: 'سررسید',
  collected: 'وصول‌شده',
  returned: 'برگشتی',
};

const INSTALLMENT_LABEL: Record<InstallmentStatus, string> = {
  scheduled: 'آینده',
  due: 'سررسید',
  paid: 'پرداخت‌شده',
  overdue: 'معوق',
};

function patientName(id: string): string {
  const p = getPatientById(id);
  return p ? `${p.firstName} ${p.lastName}` : '—';
}

export default function FinanceScreen() {
  const now = useMemo(() => new Date(), []);
  const summary = useMemo(() => getFinanceSummary(now), [now]);

  return (
    <Screen>
      <Txt weight="bold" size="xl">
        {fa.finance.title}
      </Txt>

      <View style={styles.grid}>
        <StatCard
          label={fa.finance.todayIncome}
          value={formatTomanCompact(summary.todayIncome)}
          caption={fa.common.currencyUnit}
          icon="cash"
          tint={palette.success}
          tintSoft={palette.successSoft}
        />
        <StatCard
          label={fa.finance.outstanding}
          value={formatTomanCompact(summary.outstandingDebt)}
          caption={fa.common.currencyUnit}
          icon="trending-down"
          tint={palette.danger}
          tintSoft={palette.dangerSoft}
        />
      </View>

      <SectionHeader title={fa.finance.cheques} />
      <Card>
        {summary.cheques.map((cheque, idx) => (
          <View key={cheque.id}>
            {idx > 0 ? <View style={styles.divider} /> : null}
            <View style={styles.lineRow}>
              <View style={styles.lineBody}>
                <Txt weight="medium" size="sm">
                  {patientName(cheque.patientId)} · بانک {cheque.bank}
                </Txt>
                <Txt size="xs" color={palette.inkMuted}>
                  سری {cheque.serial} · سررسید {formatJalaliShort(new Date(cheque.dueAt))}
                </Txt>
              </View>
              <View style={styles.lineEnd}>
                <Txt weight="bold" size="sm">
                  {formatToman(cheque.amount)}
                </Txt>
                <Txt size="xs" color={palette.inkFaint}>
                  {CHEQUE_LABEL[cheque.status]}
                </Txt>
              </View>
            </View>
          </View>
        ))}
      </Card>

      <SectionHeader title={fa.finance.installments} />
      <Card>
        {summary.installments.map((inst, idx) => (
          <View key={inst.id}>
            {idx > 0 ? <View style={styles.divider} /> : null}
            <View style={styles.lineRow}>
              <View style={styles.lineBody}>
                <Txt weight="medium" size="sm">
                  {patientName(inst.patientId)} · قسط {toFaDigits(inst.installmentNo)}
                </Txt>
                <Txt size="xs" color={palette.inkMuted}>
                  سررسید {formatJalaliShort(new Date(inst.dueAt))}
                </Txt>
              </View>
              <View style={styles.lineEnd}>
                <Txt weight="bold" size="sm">
                  {formatToman(inst.amount)}
                </Txt>
                <Txt
                  size="xs"
                  color={inst.status === 'overdue' ? palette.danger : palette.inkFaint}
                >
                  {INSTALLMENT_LABEL[inst.status]}
                </Txt>
              </View>
            </View>
          </View>
        ))}
      </Card>

      <Txt size="xs" color={palette.inkFaint} align="center">
        {fa.finance.emptyBody}
      </Txt>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row-reverse',
    gap: spacing.md,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: palette.border,
    marginVertical: spacing.xs,
  },
  lineRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  lineBody: {
    flex: 1,
    gap: 2,
  },
  lineEnd: {
    alignItems: 'flex-start',
    gap: 2,
  },
});
