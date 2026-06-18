import type {
  Appointment,
  Cheque,
  Installment,
  LabOrder,
  LedgerEntry,
  Patient,
} from '@/domain/types';

/**
 * Local seed dataset used to bring the Foundation + Dashboard slice to life.
 * Values are realistic sample records; every dashboard number is COMPUTED from
 * these records (no hardcoded KPI figures). Replaced by the SQLite + sync
 * kernel in a later phase.
 */

const DAY = 24 * 60 * 60 * 1000;

function at(dayOffset: number, hour = 9, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export interface SeedData {
  patients: Patient[];
  appointments: Appointment[];
  ledger: LedgerEntry[];
  cheques: Cheque[];
  installments: Installment[];
  labOrders: LabOrder[];
}

export function buildSeedData(): SeedData {
  const patients: Patient[] = [
    { id: 'p1', fileNumber: '1024', firstName: 'مریم', lastName: 'احمدی', mobile: '09121234567', nationalCode: '0061234567', birthYearJalali: 1366, status: 'in_treatment', createdAt: at(-120), lastVisitAt: at(-3), balanceDue: 2_400_000 },
    { id: 'p2', fileNumber: '1025', firstName: 'علی', lastName: 'رضایی', mobile: '09351112233', nationalCode: '0079876543', birthYearJalali: 1372, status: 'active', createdAt: at(-90), lastVisitAt: at(-10), balanceDue: 0 },
    { id: 'p3', fileNumber: '1026', firstName: 'زهرا', lastName: 'محمدی', mobile: '09124445566', nationalCode: '0064443322', birthYearJalali: 1359, status: 'in_treatment', createdAt: at(-60), lastVisitAt: at(-1), balanceDue: 5_800_000 },
    { id: 'p4', fileNumber: '1027', firstName: 'حسین', lastName: 'کریمی', mobile: '09127778899', nationalCode: '0061119988', birthYearJalali: 1345, status: 'active', createdAt: at(-45), lastVisitAt: at(-20), balanceDue: 1_200_000 },
    { id: 'p5', fileNumber: '1028', firstName: 'فاطمه', lastName: 'حسینی', mobile: '09362223344', nationalCode: '0072221100', birthYearJalali: 1380, status: 'active', createdAt: at(-30), lastVisitAt: at(-5), balanceDue: 0 },
    { id: 'p6', fileNumber: '1029', firstName: 'رضا', lastName: 'موسوی', mobile: '09129990011', nationalCode: '0068887766', birthYearJalali: 1351, status: 'in_treatment', createdAt: at(-25), lastVisitAt: at(0), balanceDue: 3_100_000 },
    { id: 'p7', fileNumber: '1030', firstName: 'سارا', lastName: 'نوری', mobile: '09337778800', nationalCode: '0075554433', birthYearJalali: 1375, status: 'active', createdAt: at(-14), lastVisitAt: at(-2), balanceDue: 0 },
    { id: 'p8', fileNumber: '1031', firstName: 'محمد', lastName: 'صادقی', mobile: '09125556677', nationalCode: '0063332211', birthYearJalali: 1360, status: 'archived', createdAt: at(-200), lastVisitAt: at(-150), balanceDue: 0 },
    { id: 'p9', fileNumber: '1032', firstName: 'نرگس', lastName: 'قاسمی', mobile: '09368889900', nationalCode: '0071110099', birthYearJalali: 1388, status: 'active', createdAt: at(-7), lastVisitAt: at(-1), balanceDue: 750_000 },
    { id: 'p10', fileNumber: '1033', firstName: 'امیر', lastName: 'جعفری', mobile: '09122223344', nationalCode: '0069998877', birthYearJalali: 1354, status: 'in_treatment', createdAt: at(-4), lastVisitAt: at(0), balanceDue: 4_500_000 },
    { id: 'p11', fileNumber: '1034', firstName: 'الهام', lastName: 'یوسفی', mobile: '09354445566', nationalCode: '0076665544', birthYearJalali: 1392, status: 'active', createdAt: at(0), lastVisitAt: at(0), balanceDue: 0 },
    { id: 'p12', fileNumber: '1035', firstName: 'بهرام', lastName: 'اکبری', mobile: '09127776655', nationalCode: '0062223344', birthYearJalali: 1340, status: 'active', createdAt: at(0), lastVisitAt: at(0), balanceDue: 0 },
    { id: 'p13', fileNumber: '1036', firstName: 'مینا', lastName: 'شریفی', mobile: '09361119988', nationalCode: '0074443311', birthYearJalali: 1383, status: 'active', createdAt: at(0), lastVisitAt: null, balanceDue: 0 },
    { id: 'p14', fileNumber: '1037', firstName: 'کاوه', lastName: 'سلطانی', mobile: '09129998822', nationalCode: '0061112233', birthYearJalali: 1369, status: 'in_treatment', createdAt: at(-2), lastVisitAt: at(0), balanceDue: 6_200_000 },
  ];

  const appointments: Appointment[] = [
    { id: 'a1', patientId: 'p1', doctorName: 'دکتر تهرانی', startAt: at(0, 9, 0), durationMinutes: 30, status: 'confirmed', reason: 'ترمیم' },
    { id: 'a2', patientId: 'p3', doctorName: 'دکتر تهرانی', startAt: at(0, 9, 30), durationMinutes: 45, status: 'checked_in', reason: 'عصب‌کشی' },
    { id: 'a3', patientId: 'p6', doctorName: 'دکتر رادمنش', startAt: at(0, 10, 30), durationMinutes: 60, status: 'in_chair', reason: 'ایمپلنت' },
    { id: 'a4', patientId: 'p10', doctorName: 'دکتر رادمنش', startAt: at(0, 12, 0), durationMinutes: 30, status: 'scheduled', reason: 'جرم‌گیری' },
    { id: 'a5', patientId: 'p14', doctorName: 'دکتر تهرانی', startAt: at(0, 14, 0), durationMinutes: 45, status: 'scheduled', reason: 'روکش' },
    { id: 'a6', patientId: 'p9', doctorName: 'دکتر رادمنش', startAt: at(0, 16, 0), durationMinutes: 30, status: 'scheduled', reason: 'معاینه' },
    { id: 'a7', patientId: 'p4', doctorName: 'دکتر تهرانی', startAt: at(1, 10, 0), durationMinutes: 30, status: 'scheduled', reason: 'کشیدن دندان' },
    { id: 'a8', patientId: 'p2', doctorName: 'دکتر رادمنش', startAt: at(2, 11, 0), durationMinutes: 30, status: 'scheduled', reason: 'پیگیری' },
  ];

  const ledger: LedgerEntry[] = [
    { id: 'l1', patientId: 'p1', type: 'charge', amount: 3_000_000, at: at(-3), note: 'ترمیم سه سطحی' },
    { id: 'l2', patientId: 'p1', type: 'payment', amount: 600_000, at: at(0, 9, 40), note: 'دریافت نقدی' },
    { id: 'l3', patientId: 'p3', type: 'charge', amount: 8_000_000, at: at(-1), note: 'عصب‌کشی + روکش' },
    { id: 'l4', patientId: 'p3', type: 'payment', amount: 2_200_000, at: at(0, 10, 5), note: 'کارت‌خوان' },
    { id: 'l5', patientId: 'p6', type: 'payment', amount: 1_500_000, at: at(0, 11, 0), note: 'قسط ایمپلنت' },
    { id: 'l6', patientId: 'p10', type: 'payment', amount: 900_000, at: at(0, 12, 30), note: 'دریافت نقدی' },
    { id: 'l7', patientId: 'p9', type: 'payment', amount: 750_000, at: at(-1), note: 'دریافت نقدی' },
    { id: 'l8', patientId: 'p14', type: 'charge', amount: 6_200_000, at: at(-2), note: 'روکش زیرکونیا' },
  ];

  const cheques: Cheque[] = [
    { id: 'c1', patientId: 'p3', bank: 'ملت', serial: '۸۸۱۲', amount: 3_600_000, dueAt: at(2), status: 'due' },
    { id: 'c2', patientId: 'p14', bank: 'سامان', serial: '۴۵۰۹', amount: 4_000_000, dueAt: at(6), status: 'registered' },
    { id: 'c3', patientId: 'p1', bank: 'پاسارگاد', serial: '۱۲۳۰', amount: 1_800_000, dueAt: at(20), status: 'registered' },
  ];

  const installments: Installment[] = [
    { id: 'i1', patientId: 'p6', installmentNo: 2, amount: 1_500_000, dueAt: at(-3), status: 'overdue' },
    { id: 'i2', patientId: 'p10', installmentNo: 1, amount: 1_200_000, dueAt: at(-1), status: 'overdue' },
    { id: 'i3', patientId: 'p14', installmentNo: 3, amount: 2_000_000, dueAt: at(5), status: 'scheduled' },
  ];

  const labOrders: LabOrder[] = [
    { id: 'lab1', patientId: 'p3', labName: 'لابراتوار آرین', item: 'روکش زیرکونیا', dueAt: at(-2), status: 'overdue' },
    { id: 'lab2', patientId: 'p14', labName: 'لابراتوار آرین', item: 'روکش PFM', dueAt: at(3), status: 'sent' },
    { id: 'lab3', patientId: 'p6', labName: 'لابراتوار مهر', item: 'اباتمنت ایمپلنت', dueAt: at(1), status: 'due' },
  ];

  return { patients, appointments, ledger, cheques, installments, labOrders };
}

export const DAY_MS = DAY;
