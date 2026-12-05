// apps/api/src/routes/school.ts
// School workspace API (added 2026-11-26).
//
// Lets a school admin (role ADMIN) and teachers (role TEACHER) keep their
// school's records on the server instead of only in the browser:
// teacher list, classes, student roster and planned activities, plus a
// participation report built from real GameAttempt rows.
//
// Who can do what
//   • ADMIN with no Admin record yet  → POST /setup creates the School.
//   • TEACHER with no Teacher record  → POST /join with the school's join code.
//   • ADMIN                           → everything in their school.
//   • TEACHER                         → read the workspace; add/remove students,
//                                       classes and activities; not teachers or
//                                       school settings.
//   • STUDENT                         → POST /link with a roster link code, so the
//                                       school can see that child's participation.
//
// School students can also sign in without an email: POST /api/auth/school-login
// with the school's student code + class + section + roll number + their own
// 8-character student code (see routes/auth.ts).
//
// Children's data: adding students requires `confirmConsent: true`, i.e. the
// school confirms it has the parents' consent to use Medhā. That
// confirmation is written to AuditLog with who gave it and when.

import { Router, Response } from 'express';
import { randomInt } from 'crypto';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthenticatedRequest } from '../middleware/auth';

const prisma = new PrismaClient();
const router = Router();

router.use(authenticate);

// ── Helpers ────────────────────────────────────────────────────────────────

// Codes avoid look-alike characters (0/O, 1/I/L) so they can be read aloud.
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function makeCode(length: number): string {
  let out = '';
  for (let i = 0; i < length; i++) out += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return out;
}

async function uniqueJoinCode(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    const code = makeCode(6);
    const taken = await prisma.school.findUnique({ where: { joinCode: code } });
    if (!taken) return code;
  }
  throw new Error('Could not generate a unique school code');
}

async function uniqueStudentCode(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    const code = makeCode(6);
    const [a, b] = await Promise.all([
      prisma.school.findUnique({ where: { studentCode: code } }),
      prisma.school.findUnique({ where: { joinCode: code } }),
    ]);
    if (!a && !b) return code;
  }
  throw new Error('Could not generate a unique school code');
}

// Schools created before student login existed get their code on first load.
async function ensureStudentCode<T extends { id: string; studentCode: string | null }>(school: T | null): Promise<T | null> {
  if (!school || school.studentCode) return school;
  const studentCode = await uniqueStudentCode();
  await prisma.school.update({ where: { id: school.id }, data: { studentCode } });
  return { ...school, studentCode };
}

// Accounts created by the school login (no email of their own) use this
// reserved, non-deliverable domain. Keep in sync with routes/auth.ts.
export const SCHOOL_LOGIN_EMAIL_DOMAIN = '@school-login.medhaa.invalid';

type Membership = { schoolId: string; role: 'admin' | 'teacher'; fullName: string };

async function getMembership(req: AuthenticatedRequest): Promise<Membership | null> {
  const user = req.user!;
  if (user.role === 'admin') {
    const admin = await prisma.admin.findUnique({ where: { userId: user.id } });
    return admin ? { schoolId: admin.schoolId, role: 'admin', fullName: admin.fullName } : null;
  }
  if (user.role === 'teacher') {
    const teacher = await prisma.teacher.findUnique({ where: { userId: user.id } });
    return teacher ? { schoolId: teacher.schoolId, role: 'teacher', fullName: teacher.fullName } : null;
  }
  return null;
}

// Resolves the caller's school or answers 403/409 and returns null.
async function requireMembership(
  req: AuthenticatedRequest,
  res: Response,
  roles: Array<'admin' | 'teacher'> = ['admin', 'teacher'],
): Promise<Membership | null> {
  if (req.user!.role !== 'admin' && req.user!.role !== 'teacher') {
    res.status(403).json({ error: 'Only school admins and teachers can use the school workspace.' });
    return null;
  }
  const m = await getMembership(req);
  if (!m) {
    res.status(409).json({ error: 'Your account is not connected to a school yet.', needsSetup: true });
    return null;
  }
  if (!roles.includes(m.role)) {
    res.status(403).json({ error: 'Only the school admin can do this.' });
    return null;
  }
  return m;
}

function clean(s: string | undefined | null): string | null {
  const t = (s ?? '').trim();
  return t ? t.slice(0, 200) : null;
}

// ── Status and setup ───────────────────────────────────────────────────────

// GET /api/school/me — is this account connected to a school?
router.get('/me', async (req: AuthenticatedRequest, res: Response) => {
  const role = req.user!.role;
  if (role !== 'admin' && role !== 'teacher') {
    res.status(403).json({ error: 'Not a school account.' });
    return;
  }
  const m = await getMembership(req);
  if (!m) {
    res.json({ connected: false, role });
    return;
  }
  const school = await ensureStudentCode(await prisma.school.findUnique({ where: { id: m.schoolId } }));
  res.json({
    connected: true,
    role: m.role,
    fullName: m.fullName,
    school: school && {
      id: school.id,
      name: school.name,
      academicYear: school.academicYear,
      // Only the admin sees the code teachers use to join.
      joinCode: m.role === 'admin' ? school.joinCode : null,
      studentCode: school.studentCode,
    },
  });
});

const setupSchema = z.object({
  schoolName: z.string().trim().min(2).max(160),
  fullName: z.string().trim().min(1).max(120),
  academicYear: z.string().trim().max(20).optional(),
});

// POST /api/school/setup — an ADMIN account creates its school (once).
router.post('/setup', requireRole(['admin']), async (req: AuthenticatedRequest, res: Response) => {
  const parsed = setupSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter the school name and your name.' });
    return;
  }
  const existing = await prisma.admin.findUnique({ where: { userId: req.user!.id } });
  if (existing) {
    res.status(409).json({ error: 'This account already manages a school.' });
    return;
  }
  const joinCode = await uniqueJoinCode();
  const studentCode = await uniqueStudentCode();
  const school = await prisma.school.create({
    data: {
      name: parsed.data.schoolName,
      academicYear: parsed.data.academicYear || null,
      joinCode,
      studentCode,
      admins: { create: { userId: req.user!.id, fullName: parsed.data.fullName } },
    },
  });
  res.status(201).json({ school: { id: school.id, name: school.name, academicYear: school.academicYear, joinCode, studentCode } });
});

const joinSchema = z.object({
  code: z.string().trim().min(4).max(12),
  fullName: z.string().trim().min(1).max(120),
});

// POST /api/school/join — a TEACHER account joins a school with its join code.
router.post('/join', requireRole(['teacher']), async (req: AuthenticatedRequest, res: Response) => {
  const parsed = joinSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter the school code and your name.' });
    return;
  }
  const existing = await prisma.teacher.findUnique({ where: { userId: req.user!.id } });
  if (existing) {
    res.status(409).json({ error: 'This account is already connected to a school.' });
    return;
  }
  const school = await prisma.school.findUnique({ where: { joinCode: parsed.data.code.toUpperCase() } });
  if (!school) {
    res.status(404).json({ error: 'No school found with that code. Ask your school admin for the code.' });
    return;
  }
  await prisma.teacher.create({ data: { userId: req.user!.id, schoolId: school.id, fullName: parsed.data.fullName } });
  res.status(201).json({ school: { id: school.id, name: school.name, academicYear: school.academicYear } });
});

// ── Workspace data ─────────────────────────────────────────────────────────

// GET /api/school/workspace — everything the workspace screens show.
router.get('/workspace', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const [school, teachers, classes, students, activities] = await Promise.all([
    prisma.school.findUnique({ where: { id: m.schoolId } }).then(ensureStudentCode),
    prisma.rosterTeacher.findMany({ where: { schoolId: m.schoolId }, orderBy: { name: 'asc' } }),
    prisma.schoolClass.findMany({ where: { schoolId: m.schoolId }, orderBy: [{ grade: 'asc' }, { section: 'asc' }] }),
    prisma.rosterStudent.findMany({ where: { schoolId: m.schoolId }, orderBy: [{ grade: 'asc' }, { section: 'asc' }, { name: 'asc' }] }),
    prisma.classActivity.findMany({ where: { schoolId: m.schoolId }, orderBy: { createdAt: 'desc' } }),
  ]);
  res.json({
    role: m.role,
    school: school && {
      id: school.id,
      name: school.name,
      academicYear: school.academicYear,
      joinCode: m.role === 'admin' ? school.joinCode : null,
      studentCode: school.studentCode,
    },
    teachers: teachers.map((t) => ({ id: t.id, name: t.name, email: t.email ?? '', role: t.roleLabel })),
    classes: classes.map((c) => ({ id: c.id, grade: c.grade, section: c.section, subject: c.subject ?? '', teacherId: c.rosterTeacherId ?? '' })),
    students: students.map((s) => ({
      id: s.id,
      name: s.name,
      grade: s.grade ?? '',
      section: s.section ?? '',
      roll: s.roll ?? '',
      parent: s.parentContact ?? '',
      classId: s.classId ?? '',
      linkCode: s.linkCode,
      linked: !!s.studentId,
    })),
    activities: activities.map((a) => ({
      id: a.id,
      name: a.name,
      gameSlug: a.gameSlug ?? '',
      domain: a.domain ?? '',
      duration: a.duration ?? '',
      assignedClassIds: a.classIds,
    })),
  });
});

const profileSchema = z.object({
  name: z.string().trim().min(2).max(160).optional(),
  academicYear: z.string().trim().max(20).optional(),
});

// PATCH /api/school/profile — admin edits the school name / academic year.
router.patch('/profile', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res, ['admin']);
  if (!m) return;
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid school details.' });
    return;
  }
  const school = await prisma.school.update({
    where: { id: m.schoolId },
    data: {
      ...(parsed.data.name ? { name: parsed.data.name } : {}),
      ...(parsed.data.academicYear !== undefined ? { academicYear: parsed.data.academicYear || null } : {}),
    },
  });
  res.json({ school: { id: school.id, name: school.name, academicYear: school.academicYear } });
});

// ── Teachers (admin only) ──────────────────────────────────────────────────

const teacherSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().max(200).optional(),
  role: z.string().trim().max(60).optional(),
});

router.post('/teachers', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res, ['admin']);
  if (!m) return;
  const list = Array.isArray(req.body?.teachers) ? req.body.teachers : [req.body];
  if (list.length === 0 || list.length > 500) {
    res.status(400).json({ error: 'Send between 1 and 500 teachers.' });
    return;
  }
  const rows = [];
  for (const item of list) {
    const p = teacherSchema.safeParse(item);
    if (!p.success) continue;
    rows.push({ schoolId: m.schoolId, name: p.data.name, email: clean(p.data.email), roleLabel: clean(p.data.role) ?? 'Teacher' });
  }
  if (rows.length === 0) {
    res.status(400).json({ error: 'Each teacher needs a name.' });
    return;
  }
  const created = await prisma.$transaction(rows.map((data) => prisma.rosterTeacher.create({ data })));
  res.status(201).json({ teachers: created.map((t) => ({ id: t.id, name: t.name, email: t.email ?? '', role: t.roleLabel })) });
});

router.delete('/teachers/:id', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res, ['admin']);
  if (!m) return;
  const result = await prisma.rosterTeacher.deleteMany({ where: { id: String(req.params.id), schoolId: m.schoolId } });
  res.status(result.count ? 204 : 404).end();
});

// ── Classes ────────────────────────────────────────────────────────────────

const classSchema = z.object({
  grade: z.string().trim().min(1).max(40),
  section: z.string().trim().min(1).max(20),
  subject: z.string().trim().max(80).optional(),
  teacherId: z.string().trim().max(60).optional(),
});

router.post('/classes', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const parsed = classSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'A class needs a grade and a section.' });
    return;
  }
  let rosterTeacherId: string | null = null;
  if (parsed.data.teacherId) {
    const t = await prisma.rosterTeacher.findFirst({ where: { id: parsed.data.teacherId, schoolId: m.schoolId } });
    rosterTeacherId = t ? t.id : null;
  }
  const dup = await prisma.schoolClass.findFirst({
    where: { schoolId: m.schoolId, grade: parsed.data.grade, section: parsed.data.section },
  });
  if (dup) {
    res.status(409).json({ error: `Class ${parsed.data.grade} ${parsed.data.section} already exists.` });
    return;
  }
  const c = await prisma.schoolClass.create({
    data: { schoolId: m.schoolId, grade: parsed.data.grade, section: parsed.data.section, subject: clean(parsed.data.subject), rosterTeacherId },
  });
  // Students already on the roster with this grade/section join the class.
  await prisma.rosterStudent.updateMany({
    where: { schoolId: m.schoolId, grade: c.grade, section: c.section, classId: null },
    data: { classId: c.id },
  });
  res.status(201).json({ class: { id: c.id, grade: c.grade, section: c.section, subject: c.subject ?? '', teacherId: c.rosterTeacherId ?? '' } });
});

router.delete('/classes/:id', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const result = await prisma.schoolClass.deleteMany({ where: { id: String(req.params.id), schoolId: m.schoolId } });
  res.status(result.count ? 204 : 404).end();
});

// ── Students ───────────────────────────────────────────────────────────────

const studentSchema = z.object({
  name: z.string().trim().min(1).max(120),
  grade: z.string().trim().max(40).optional(),
  section: z.string().trim().max(20).optional(),
  roll: z.string().trim().max(40).optional(),
  parent: z.string().trim().max(200).optional(),
});

router.post('/students', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  if (req.body?.confirmConsent !== true) {
    res.status(400).json({
      error: 'Please confirm that your school has parents’ consent for these students to use Medhā.',
      needsConsent: true,
    });
    return;
  }
  const list = Array.isArray(req.body?.students) ? req.body.students : [req.body];
  if (list.length === 0 || list.length > 2000) {
    res.status(400).json({ error: 'Send between 1 and 2000 students at a time.' });
    return;
  }
  const classes = await prisma.schoolClass.findMany({ where: { schoolId: m.schoolId } });
  const classFor = (grade: string | null, section: string | null) =>
    classes.find((c) => c.grade === grade && c.section === section)?.id ?? null;

  // 31^8 ≈ 850 billion codes, so collisions are practically impossible; the
  // unique index still guards against one.
  const usedCodes = new Set<string>();
  const nextCode = () => { let c = makeCode(8); while (usedCodes.has(c)) c = makeCode(8); usedCodes.add(c); return c; };
  const rows = [];
  for (const item of list) {
    const p = studentSchema.safeParse(item);
    if (!p.success) continue;
    const grade = clean(p.data.grade);
    const section = clean(p.data.section);
    rows.push({
      schoolId: m.schoolId,
      name: p.data.name,
      grade,
      section,
      roll: clean(p.data.roll),
      parentContact: clean(p.data.parent),
      classId: classFor(grade, section),
      linkCode: nextCode(),
    });
  }
  if (rows.length === 0) {
    res.status(400).json({ error: 'Each student needs a name.' });
    return;
  }
  const created = await prisma.$transaction(rows.map((data) => prisma.rosterStudent.create({ data })));
  await prisma.auditLog.create({
    data: {
      userId: req.user!.id,
      action: 'school.students.added_with_school_consent',
      metadata: { schoolId: m.schoolId, count: created.length, confirmedBy: m.fullName, role: m.role },
    },
  });
  res.status(201).json({
    students: created.map((s) => ({
      id: s.id, name: s.name, grade: s.grade ?? '', section: s.section ?? '', roll: s.roll ?? '',
      parent: s.parentContact ?? '', classId: s.classId ?? '', linkCode: s.linkCode, linked: false,
    })),
  });
});

router.delete('/students/:id', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const entry = await prisma.rosterStudent.findFirst({ where: { id: String(req.params.id), schoolId: m.schoolId } });
  if (!entry) {
    res.status(404).end();
    return;
  }
  // Removing a roster entry also unlinks the child's account from this school.
  if (entry.studentId) {
    await prisma.student.updateMany({ where: { id: entry.studentId, schoolId: m.schoolId }, data: { schoolId: null } });
    // An account that only existed through the school login can no longer
    // sign in once the school removes the child.
    const st = await prisma.student.findUnique({ where: { id: entry.studentId }, include: { user: true } });
    if (st && st.user.email.endsWith(SCHOOL_LOGIN_EMAIL_DOMAIN)) {
      await prisma.user.update({ where: { id: st.userId }, data: { isActive: false } });
    }
  }
  await prisma.rosterStudent.delete({ where: { id: entry.id } });
  res.status(204).end();
});

// POST /api/school/students/:id/new-code — replace a student's login code
// (e.g. it was shared). The old code stops working; progress is kept.
router.post('/students/:id/new-code', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const entry = await prisma.rosterStudent.findFirst({ where: { id: String(req.params.id), schoolId: m.schoolId } });
  if (!entry) {
    res.status(404).end();
    return;
  }
  let linkCode = makeCode(8);
  for (let i = 0; i < 10 && (await prisma.rosterStudent.findUnique({ where: { linkCode } })); i++) linkCode = makeCode(8);
  await prisma.rosterStudent.update({ where: { id: entry.id }, data: { linkCode } });
  await prisma.auditLog.create({ data: { userId: req.user!.id, action: 'school.students.new_code', metadata: { rosterStudentId: entry.id } } });
  res.json({ linkCode });
});

// ── Activities ─────────────────────────────────────────────────────────────

const activitySchema = z.object({
  name: z.string().trim().min(1).max(160),
  gameSlug: z.string().trim().max(120).optional(),
  domain: z.string().trim().max(80).optional(),
  duration: z.string().trim().max(40).optional(),
  classIds: z.array(z.string().max(60)).max(200).optional(),
});

router.post('/activities', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const parsed = activitySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'An activity needs a name.' });
    return;
  }
  const wanted = parsed.data.classIds ?? [];
  const valid = wanted.length
    ? (await prisma.schoolClass.findMany({ where: { schoolId: m.schoolId, id: { in: wanted } }, select: { id: true } })).map((c) => c.id)
    : [];
  const a = await prisma.classActivity.create({
    data: {
      schoolId: m.schoolId,
      name: parsed.data.name,
      gameSlug: clean(parsed.data.gameSlug),
      domain: clean(parsed.data.domain),
      duration: clean(parsed.data.duration),
      classIds: valid,
      createdById: req.user!.id,
    },
  });
  res.status(201).json({
    activity: { id: a.id, name: a.name, gameSlug: a.gameSlug ?? '', domain: a.domain ?? '', duration: a.duration ?? '', assignedClassIds: a.classIds },
  });
});

router.delete('/activities/:id', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const result = await prisma.classActivity.deleteMany({ where: { id: String(req.params.id), schoolId: m.schoolId } });
  res.status(result.count ? 204 : 404).end();
});

// ── Participation report ───────────────────────────────────────────────────

// GET /api/school/participation?days=30 — real activity from linked students.
// Reports counts and time, not "scores out of 100", per class.
router.get('/participation', async (req: AuthenticatedRequest, res: Response) => {
  const m = await requireMembership(req, res);
  if (!m) return;
  const days = Math.min(365, Math.max(1, Number(req.query.days) || 30));
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [classes, roster] = await Promise.all([
    prisma.schoolClass.findMany({ where: { schoolId: m.schoolId } }),
    prisma.rosterStudent.findMany({ where: { schoolId: m.schoolId } }),
  ]);
  const linkedIds = roster.filter((r) => r.studentId).map((r) => r.studentId as string);
  const attempts = linkedIds.length
    ? await prisma.gameAttempt.findMany({
        where: { studentId: { in: linkedIds }, startTime: { gte: since } },
        select: { studentId: true, durationMs: true, completionStatus: true, game: { select: { slug: true, title: true, domain: true } } },
      })
    : [];

  const byStudent = new Map<string, { sessions: number; completed: number; minutes: number }>();
  const byDomain = new Map<string, number>();
  for (const a of attempts) {
    const s = byStudent.get(a.studentId) ?? { sessions: 0, completed: 0, minutes: 0 };
    s.sessions += 1;
    if (a.completionStatus === 'completed') s.completed += 1;
    s.minutes += Math.round((a.durationMs ?? 0) / 60000);
    byStudent.set(a.studentId, s);
    byDomain.set(a.game.domain, (byDomain.get(a.game.domain) ?? 0) + 1);
  }

  const classRows = [...classes, { id: '', grade: 'No class', section: '' }].map((c) => {
    const members = roster.filter((r) => (r.classId ?? '') === c.id);
    const linked = members.filter((r) => r.studentId);
    const active = linked.filter((r) => (byStudent.get(r.studentId as string)?.sessions ?? 0) > 0);
    const totals = linked.reduce(
      (acc, r) => {
        const s = byStudent.get(r.studentId as string);
        if (s) { acc.sessions += s.sessions; acc.completed += s.completed; acc.minutes += s.minutes; }
        return acc;
      },
      { sessions: 0, completed: 0, minutes: 0 },
    );
    return {
      classId: c.id,
      label: c.section ? `${c.grade} ${c.section}` : c.grade,
      students: members.length,
      linkedStudents: linked.length,
      activeStudents: active.length,
      ...totals,
    };
  }).filter((row) => row.students > 0 || row.classId !== '');

  res.json({
    days,
    totals: {
      students: roster.length,
      linkedStudents: linkedIds.length,
      activeStudents: [...byStudent.keys()].length,
      sessions: attempts.length,
      minutes: [...byStudent.values()].reduce((n, s) => n + s.minutes, 0),
    },
    classes: classRows,
    domains: [...byDomain.entries()].map(([domain, sessions]) => ({ domain, sessions })).sort((a, b) => b.sessions - a.sessions),
  });
});

// ── Student links their account to the school roster ───────────────────────

// POST /api/school/link { code } — a logged-in student enters the code the
// school gave them; their games then count in the school's participation.
router.post('/link', requireRole(['student']), async (req: AuthenticatedRequest, res: Response) => {
  const code = String(req.body?.code ?? '').trim().toUpperCase();
  if (code.length < 6) {
    res.status(400).json({ error: 'Please enter the code from your school.' });
    return;
  }
  const student = await prisma.student.findUnique({ where: { userId: req.user!.id } });
  if (!student) {
    res.status(404).json({ error: 'Student profile not found.' });
    return;
  }
  const entry = await prisma.rosterStudent.findUnique({ where: { linkCode: code }, include: { school: true } });
  if (!entry) {
    res.status(404).json({ error: 'That code was not found. Please check it with your teacher.' });
    return;
  }
  if (entry.studentId && entry.studentId !== student.id) {
    res.status(409).json({ error: 'This code has already been used by another account. Ask your teacher for help.' });
    return;
  }
  await prisma.$transaction([
    prisma.rosterStudent.updateMany({ where: { studentId: student.id, NOT: { id: entry.id } }, data: { studentId: null } }),
    prisma.rosterStudent.update({ where: { id: entry.id }, data: { studentId: student.id } }),
    prisma.student.update({ where: { id: student.id }, data: { schoolId: entry.schoolId } }),
  ]);
  res.json({ school: { name: entry.school.name }, className: [entry.grade, entry.section].filter(Boolean).join(' ') });
});

export default router;
