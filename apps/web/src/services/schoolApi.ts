// apps/web/src/services/schoolApi.ts
// Client for the school workspace API (/api/school). Used by the School and
// Teacher workspaces so their students, classes, teachers and activities are
// saved on the server instead of being lost on refresh.

import { API_URL } from '../utils/apiConfig';
import { authFetch } from '../utils/authFetch';

export type WsStudent = {
  id: string; name: string; grade: string; section: string; roll?: string; parent?: string;
  classId?: string; linkCode?: string; linked?: boolean;
};
export type WsTeacher = { id: string; name: string; email?: string; role: string };
export type WsClass = { id: string; grade: string; section: string; subject?: string; teacherId?: string };
export type WsActivity = { id: string; name: string; domain: string; duration: string; gameSlug?: string; assignedClassIds: string[] };
export type WsSchool = { id: string; name: string; academicYear: string | null; joinCode: string | null; studentCode?: string | null };

export type Workspace = {
  role: 'admin' | 'teacher';
  school: WsSchool | null;
  students: WsStudent[];
  teachers: WsTeacher[];
  classes: WsClass[];
  activities: WsActivity[];
};

export type SchoolStatus =
  | { connected: false; role: 'admin' | 'teacher' }
  | { connected: true; role: 'admin' | 'teacher'; fullName: string; school: WsSchool };

export type Participation = {
  days: number;
  totals: { students: number; linkedStudents: number; activeStudents: number; sessions: number; minutes: number };
  classes: Array<{ classId: string; label: string; students: number; linkedStudents: number; activeStudents: number; sessions: number; completed: number; minutes: number }>;
  domains: Array<{ domain: string; sessions: number }>;
};

export class SchoolApiError extends Error {
  status: number;
  needsSetup: boolean;
  constructor(message: string, status: number, needsSetup = false) {
    super(message);
    this.status = status;
    this.needsSetup = needsSetup;
  }
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await authFetch(`${API_URL}/school${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  if (res.status === 204) return undefined as T;
  let body: any = null;
  try { body = await res.json(); } catch { body = null; }
  if (!res.ok) {
    throw new SchoolApiError(body?.error || 'Something went wrong. Please try again.', res.status, !!body?.needsSetup);
  }
  return body as T;
}

const post = <T>(path: string, data: unknown) => call<T>(path, { method: 'POST', body: JSON.stringify(data) });

export const schoolApi = {
  me: () => call<SchoolStatus>('/me'),
  setup: (schoolName: string, fullName: string, academicYear?: string) =>
    post<{ school: WsSchool }>('/setup', { schoolName, fullName, academicYear }),
  join: (code: string, fullName: string) => post<{ school: WsSchool }>('/join', { code, fullName }),
  workspace: () => call<Workspace>('/workspace'),
  saveProfile: (name: string, academicYear: string) =>
    call<{ school: WsSchool }>('/profile', { method: 'PATCH', body: JSON.stringify({ name, academicYear }) }),

  addStudents: (students: Array<Omit<WsStudent, 'id'>>) =>
    post<{ students: WsStudent[] }>('/students', { students, confirmConsent: true }),
  removeStudent: (id: string) => call<void>(`/students/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  addTeachers: (teachers: Array<Omit<WsTeacher, 'id'>>) => post<{ teachers: WsTeacher[] }>('/teachers', { teachers }),
  removeTeacher: (id: string) => call<void>(`/teachers/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  addClass: (grade: string, section: string, teacherId?: string, subject?: string) =>
    post<{ class: WsClass }>('/classes', { grade, section, teacherId: teacherId || undefined, subject: subject || undefined }),
  removeClass: (id: string) => call<void>(`/classes/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  addActivity: (a: { name: string; domain?: string; duration?: string; gameSlug?: string; classIds: string[] }) =>
    post<{ activity: WsActivity }>('/activities', a),
  removeActivity: (id: string) => call<void>(`/activities/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  participation: (days = 30) => call<Participation>(`/participation?days=${days}`),
  newStudentCode: (id: string) => post<{ linkCode: string }>(`/students/${encodeURIComponent(id)}/new-code`, {}),
  linkStudent: (code: string) => post<{ school: { name: string }; className: string }>('/link', { code }),
};
