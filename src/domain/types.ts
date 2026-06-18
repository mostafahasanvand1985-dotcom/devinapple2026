/** Core domain entities for MinaDent (P4 Entity Contracts, initial slice). */

export type PatientStatus = 'active' | 'in_treatment' | 'archived';

export interface Patient {
  id: string;
  fileNumber: string;
  firstName: string;
  lastName: string;
  mobile: string;
  nationalCode: string;
  birthYearJalali: number;
  status: PatientStatus;
  createdAt: string; // ISO
  lastVisitAt: string | null; // ISO
  balanceDue: number; // Toman, positive = patient owes clinic
}

export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'checked_in'
  | 'in_chair'
  | 'done'
  | 'cancelled';

export interface Appointment {
  id: string;
  patientId: string;
  doctorName: string;
  startAt: string; // ISO
  durationMinutes: number;
  status: AppointmentStatus;
  reason: string;
}

export type LedgerType = 'charge' | 'payment' | 'discount';

export interface LedgerEntry {
  id: string;
  patientId: string;
  type: LedgerType;
  amount: number; // Toman
  at: string; // ISO
  note: string;
}

export type ChequeStatus = 'registered' | 'due' | 'collected' | 'returned';

export interface Cheque {
  id: string;
  patientId: string;
  bank: string;
  serial: string;
  amount: number;
  dueAt: string; // ISO
  status: ChequeStatus;
}

export type InstallmentStatus = 'scheduled' | 'due' | 'paid' | 'overdue';

export interface Installment {
  id: string;
  patientId: string;
  installmentNo: number;
  amount: number;
  dueAt: string; // ISO
  status: InstallmentStatus;
}

export type LabOrderStatus = 'sent' | 'due' | 'overdue' | 'delivered' | 'returned';

export interface LabOrder {
  id: string;
  patientId: string;
  labName: string;
  item: string;
  dueAt: string; // ISO
  status: LabOrderStatus;
}

export type AlertSeverity = 'danger' | 'warning' | 'info';

export interface ClinicAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  detail: string;
}
