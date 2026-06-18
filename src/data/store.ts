import { isSameJalaliDay } from '@/utils/jalali';
import { toFaDigits } from '@/utils/format';
import type {
  Appointment,
  Cheque,
  ClinicAlert,
  Installment,
  LabOrder,
  Patient,
} from '@/domain/types';
import { buildSeedData, DAY_MS, type SeedData } from './seed';

let cache: SeedData | null = null;

function data(): SeedData {
  if (!cache) {
    cache = buildSeedData();
  }
  return cache;
}

export function getPatients(): Patient[] {
  return data().patients;
}

export function getPatientById(id: string): Patient | undefined {
  return data().patients.find((p) => p.id === id);
}

export function searchPatients(query: string): Patient[] {
  const q = query.trim();
  const all = data().patients.filter((p) => p.status !== 'archived');
  if (!q) {
    return [...all].sort((a, b) =>
      (b.lastVisitAt ?? '').localeCompare(a.lastVisitAt ?? ''),
    );
  }
  return all.filter(
    (p) =>
      `${p.firstName} ${p.lastName}`.includes(q) ||
      p.mobile.includes(q) ||
      p.fileNumber.includes(q),
  );
}

export function getNextAppointmentForPatient(patientId: string) {
  const now = Date.now();
  return data()
    .appointments.filter(
      (a) =>
        a.patientId === patientId &&
        new Date(a.startAt).getTime() >= now &&
        a.status !== 'cancelled',
    )
    .sort((a, b) => a.startAt.localeCompare(b.startAt))[0];
}

export interface AppointmentWithPatient {
  appointment: Appointment;
  patient: Patient | undefined;
}

export function getAppointmentsForDay(now: Date = new Date()): AppointmentWithPatient[] {
  return data()
    .appointments.filter((a) => isSameJalaliDay(new Date(a.startAt), now))
    .sort((a, b) => a.startAt.localeCompare(b.startAt))
    .map((appointment) => ({
      appointment,
      patient: getPatientById(appointment.patientId),
    }));
}

export interface FinanceSummary {
  todayIncome: number;
  outstandingDebt: number;
  cheques: Cheque[];
  installments: Installment[];
}

export function getFinanceSummary(now: Date = new Date()): FinanceSummary {
  const d = data();
  const todayIncome = d.ledger
    .filter((l) => l.type === 'payment' && isSameJalaliDay(new Date(l.at), now))
    .reduce((sum, l) => sum + l.amount, 0);
  const outstandingDebt = d.patients.reduce((sum, p) => sum + p.balanceDue, 0);
  return {
    todayIncome,
    outstandingDebt,
    cheques: [...d.cheques].sort((a, b) => a.dueAt.localeCompare(b.dueAt)),
    installments: [...d.installments].sort((a, b) => a.dueAt.localeCompare(b.dueAt)),
  };
}

export interface DashboardSummary {
  appointmentsToday: number;
  newPatientsToday: number;
  inTreatment: number;
  waitlist: number;
  todayIncome: number;
  outstandingDebt: number;
  chequesDueSoon: number;
  overdueInstallments: number;
  alerts: ClinicAlert[];
  healthScore: number; // 0..100
}

export function getDashboardSummary(now: Date = new Date()): DashboardSummary {
  const d = data();

  const appointmentsToday = d.appointments.filter((a) =>
    isSameJalaliDay(new Date(a.startAt), now),
  ).length;

  const newPatientsToday = d.patients.filter((p) =>
    isSameJalaliDay(new Date(p.createdAt), now),
  ).length;

  const inTreatment = d.patients.filter((p) => p.status === 'in_treatment').length;

  const waitlist = d.appointments.filter((a) => a.status === 'scheduled').length;

  const todayIncome = d.ledger
    .filter((l) => l.type === 'payment' && isSameJalaliDay(new Date(l.at), now))
    .reduce((sum, l) => sum + l.amount, 0);

  const outstandingDebt = d.patients.reduce((sum, p) => sum + p.balanceDue, 0);

  const soon = now.getTime() + 7 * DAY_MS;
  const chequesDueSoon = d.cheques.filter(
    (c) =>
      c.status !== 'collected' &&
      c.status !== 'returned' &&
      new Date(c.dueAt).getTime() <= soon,
  ).length;

  const overdueInstallments = d.installments.filter(
    (i) => i.status === 'overdue',
  ).length;

  const overdueLabs = d.labOrders.filter((l) => l.status === 'overdue');

  const alerts = buildAlerts(overdueLabs, chequesDueSoon, overdueInstallments, appointmentsToday);

  // Simple weighted health score: penalize overdue debt/labs/installments.
  let score = 100;
  score -= overdueLabs.length * 8;
  score -= overdueInstallments * 6;
  score -= chequesDueSoon * 3;
  score = Math.max(0, Math.min(100, score));

  return {
    appointmentsToday,
    newPatientsToday,
    inTreatment,
    waitlist,
    todayIncome,
    outstandingDebt,
    chequesDueSoon,
    overdueInstallments,
    alerts,
    healthScore: score,
  };
}

function buildAlerts(
  overdueLabs: LabOrder[],
  chequesDueSoon: number,
  overdueInstallments: number,
  appointmentsToday: number,
): ClinicAlert[] {
  const alerts: ClinicAlert[] = [];

  overdueLabs.forEach((lab) => {
    const patient = getPatientById(lab.patientId);
    alerts.push({
      id: `lab-${lab.id}`,
      severity: 'danger',
      title: 'سفارش لاب سررسید گذشته',
      detail: `${lab.item} — ${patient ? `${patient.firstName} ${patient.lastName}` : ''} (${lab.labName})`,
    });
  });

  if (overdueInstallments > 0) {
    alerts.push({
      id: 'inst-overdue',
      severity: 'warning',
      title: 'اقساط معوق',
      detail: `${toFaDigits(overdueInstallments)} قسط نیاز به پیگیری دارد`,
    });
  }

  if (chequesDueSoon > 0) {
    alerts.push({
      id: 'cheque-soon',
      severity: 'warning',
      title: 'چک نزدیک سررسید',
      detail: `${toFaDigits(chequesDueSoon)} چک طی روزهای آینده سررسید می‌شود`,
    });
  }

  if (appointmentsToday > 0) {
    alerts.push({
      id: 'confirm-appts',
      severity: 'info',
      title: 'نوبت‌های امروز',
      detail: `${toFaDigits(appointmentsToday)} نوبت برای امروز ثبت شده است`,
    });
  }

  return alerts;
}
