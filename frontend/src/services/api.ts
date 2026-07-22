import axios from 'axios';
import type {
  User,
  ElderlyProfile,
  Medication,
  Appointment,
  TodaySchedule,
  AdherenceRecord,
  AdherenceStats,
  MedicalRecord,
  MissedNotification,
} from '../types';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ user: User }>('/auth/login', { email, password }).then((r) => r.data),
  register: (name: string, email: string, password: string, role: 'elderly' | 'caregiver') =>
    api.post<{ user: User }>('/auth/register', { name, email, password, role }).then((r) => r.data),
  logout: () => api.post('/auth/logout').then((r) => r.data),
  getMe: () => api.get<User>('/auth/me').then((r) => r.data),
};

// Elderly Profiles
export const elderlyApi = {
  getProfiles: () =>
    api.get<ElderlyProfile[]>('/elderly/profiles').then((r) => r.data),
  createProfile: (data: Partial<ElderlyProfile>) =>
    api.post<ElderlyProfile>('/elderly/profiles', data).then((r) => r.data),
  createAccount: (data: { name: string; email: string; password: string; birthDate?: string; notes?: string }) =>
    api.post<ElderlyProfile>('/elderly/profiles/create-account', data).then((r) => r.data),
  getProfile: (id: string) =>
    api.get<ElderlyProfile>(`/elderly/profiles/${id}`).then((r) => r.data),
  updateProfile: (id: string, data: Partial<ElderlyProfile>) =>
    api.put<ElderlyProfile>(`/elderly/profiles/${id}`, data).then((r) => r.data),
  deleteProfile: (id: string) => api.delete(`/elderly/profiles/${id}`).then((r) => r.data),
};

// Medications
export const medicationApi = {
  getMedications: (profileId: string) =>
    api.get<Medication[]>(`/medications`, { params: { elderlyProfileId: profileId } }).then((r) => r.data),
  createMedication: (data: Partial<Medication>) =>
    api.post<Medication>('/medications', data).then((r) => r.data),
  getMedication: (id: string) =>
    api.get<Medication>(`/medications/${id}`).then((r) => r.data),
  updateMedication: (id: string, data: Partial<Medication>) =>
    api.put<Medication>(`/medications/${id}`, data).then((r) => r.data),
  deleteMedication: (id: string) => api.delete(`/medications/${id}`).then((r) => r.data),
};

// Schedule
export const scheduleApi = {
  getTodaySchedule: (profileId: string) =>
    api.get<TodaySchedule[]>('/schedule/today', { params: { elderlyProfileId: profileId } }).then((r) => r.data),
  getNowSchedule: (profileId: string) =>
    api.get<TodaySchedule[]>('/schedule/now', { params: { elderlyProfileId: profileId } }).then((r) => r.data),
};

// Adherence
export const adherenceApi = {
  recordAdherence: (data: {
    medicationId: string;
    scheduledAt: string;
    status: 'taken' | 'skipped';
    reason?: string;
  }) =>
    api.post<AdherenceRecord>('/adherence', data).then((r) => r.data),
  getAdherenceRecords: (params: {
    elderlyProfileId?: string;
    startDate?: string;
    endDate?: string;
    medicationId?: string;
  }) =>
    api.get<AdherenceRecord[]>('/adherence', { params }).then((r) => r.data),
  getAdherenceStats: (params: {
    elderlyProfileId: string;
    startDate?: string;
    endDate?: string;
  }) =>
    api.get<AdherenceStats>('/adherence/stats', { params }).then((r) => r.data),
};

// Appointments
export const appointmentApi = {
  getAppointments: (profileId: string) =>
    api.get<Appointment[]>('/appointments', { params: { elderlyProfileId: profileId } }).then((r) => r.data),
  createAppointment: (data: Partial<Appointment>) =>
    api.post<Appointment>('/appointments', data).then((r) => r.data),
  updateAppointment: (id: string, data: Partial<Appointment>) =>
    api.put<Appointment>(`/appointments/${id}`, data).then((r) => r.data),
  deleteAppointment: (id: string) => api.delete(`/appointments/${id}`).then((r) => r.data),
};

// Notifications
export const notificationApi = {
  subscribe: (subscription: PushSubscription) =>
    api.post('/notifications/subscribe', subscription).then((r) => r.data),
  getMissed: (profileId: string) =>
    api.get<MissedNotification[]>('/notifications/missed', { params: { elderlyProfileId: profileId } }).then((r) => r.data),
};

// Medical Records
export const medicalRecordApi = {
  getRecords: (profileId: string) =>
    api.get<MedicalRecord[]>('/medical-records', { params: { elderlyProfileId: profileId } }).then((r) => r.data),
  createRecord: (data: { medicationId: string; elderlyProfileId: string; symptoms: string; severity: string; notes?: string }) =>
    api.post<MedicalRecord>('/medical-records', data).then((r) => r.data),
  updateRecord: (id: string, data: { symptoms?: string; severity?: string; notes?: string }) =>
    api.put<MedicalRecord>(`/medical-records/${id}`, data).then((r) => r.data),
  deleteRecord: (id: string) =>
    api.delete(`/medical-records/${id}`).then((r) => r.data),
};

