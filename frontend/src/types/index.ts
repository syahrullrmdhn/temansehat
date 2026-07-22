export interface User {
  id: string;
  name: string;
  email: string;
  role: 'elderly' | 'caregiver';
}

export interface ElderlyProfile {
  id: string;
  userId?: string;
  displayName: string;
  birthDate?: string;
  notes?: string;
  user?: { id: string; name: string; email: string };
}

export interface Medication {
  id: string;
  elderlyProfileId: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate?: string;
  endDate?: string;
  notes?: string;
  imageUrl?: string;
  scheduleTimes: ScheduleTime[];
}

export interface ScheduleTime {
  id: string;
  medicationId: string;
  timeOfDay: string;
}

export interface AdherenceRecord {
  id: string;
  medicationId: string;
  scheduledAt: string;
  takenAt?: string;
  status: 'taken' | 'skipped' | 'missed';
  reason?: string;
  medication?: Medication;
}

export interface Appointment {
  id: string;
  elderlyProfileId: string;
  doctorName: string;
  location: string;
  scheduledAt: string;
  notes?: string;
  reminderSent: boolean;
}

export interface TodaySchedule {
  medicationId: string;
  medicationName: string;
  dosage: string;
  scheduleTimeId: string;
  timeOfDay: string;
  status: 'taken' | 'skipped' | 'missed' | 'upcoming' | 'due';
  adherenceRecordId?: string;
}

export interface AdherenceStats {
  total: number;
  taken: number;
  skipped: number;
  missed: number;
  adherenceRate: number;
  dailyData: { date: string; taken: number; missed: number; skipped: number }[];
}

export interface MedicalRecord {
  id: string;
  medicationId: string;
  elderlyProfileId: string;
  recordedAt: string;
  symptoms: string;
  severity: 'ringan' | 'sedang' | 'berat';
  notes?: string;
  medication?: {
    id: string;
    name: string;
    dosage: string;
    frequency: string;
    startDate?: string;
    endDate?: string;
  };
}

export interface MissedNotification {
  medicationId: string;
  medicationName: string;
  dosage: string;
  timeOfDay: string;
  scheduledAt: string;
}
