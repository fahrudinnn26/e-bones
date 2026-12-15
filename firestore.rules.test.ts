/**
 * Security Rules Behavioral Verification Specification (Phase 0 TDD)
 * Maps each of the 12 Dirty Dozen adversarial payloads to expected PERMISSION_DENIED outcomes.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  enforcedByPillar: string;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Profile Write',
    operation: 'create',
    path: '/users/u1',
    auth: null,
    payload: { uid: 'u1', displayName: 'Anon', email: 'a@b.com', accountCategory: 'siswa' },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 10 (Auth Gate: isVerifiedSignedIn())'
  },
  {
    id: 2,
    name: 'Unverified Email Write',
    operation: 'create',
    path: '/users/u1',
    auth: { uid: 'u1', email: 'u1@school.id', email_verified: false },
    payload: { uid: 'u1', displayName: 'Siswa', email: 'u1@school.id', accountCategory: 'siswa' },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Email Verification Gate (email_verified == true)'
  },
  {
    id: 3,
    name: 'Admin Email Spoof without Verification',
    operation: 'list',
    path: '/users',
    auth: { uid: 'attacker', email: 'yudhaaliefiah@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'isAdmin() requires email_verified == true'
  },
  {
    id: 4,
    name: 'Cross-User PII Read',
    operation: 'get',
    path: '/users/u1',
    auth: { uid: 'u2', email: 'u2@school.id', email_verified: true },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 6 (PII Isolation: isOwner(userId))'
  },
  {
    id: 5,
    name: 'Shadow Field Injection (isAdmin: true)',
    operation: 'create',
    path: '/users/u1',
    auth: { uid: 'u1', email: 'u1@school.id', email_verified: true },
    payload: { uid: 'u1', displayName: 'Siswa', email: 'u1@school.id', accountCategory: 'siswa', isAdmin: true },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 2 (keys().hasOnly() in isValidUserProfile)'
  },
  {
    id: 6,
    name: 'Identity Spoofing in UserProfile',
    operation: 'create',
    path: '/users/u1',
    auth: { uid: 'u1', email: 'u1@school.id', email_verified: true },
    payload: { uid: 'u2', displayName: 'Siswa', email: 'u1@school.id', accountCategory: 'siswa' },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 2 (data.uid == request.auth.uid && data.uid == userId)'
  },
  {
    id: 7,
    name: 'Path ID Poisoning (Oversized ID)',
    operation: 'create',
    path: `/classes/${'A'.repeat(200)}`,
    auth: { uid: 't1', email: 't1@school.id', email_verified: true },
    payload: { classCode: 'A'.repeat(200), className: 'VIII-A', teacherId: 't1', teacherName: 'Guru' },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 3 (isValidClassCode(classId))'
  },
  {
    id: 8,
    name: 'Blanket Class Listing',
    operation: 'list',
    path: '/classes',
    auth: { uid: 'u2', email: 'u2@school.id', email_verified: true },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 8 (resource.data.teacherId == request.auth.uid)'
  },
  {
    id: 9,
    name: 'Classroom Teacher Hijack',
    operation: 'update',
    path: '/classes/EBONES8A',
    auth: { uid: 'u2', email: 'u2@school.id', email_verified: true },
    payload: { teacherId: 'u2' },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 4 & 12 (teacherId immutable & owner check)'
  },
  {
    id: 10,
    name: 'Orphaned Class Submission',
    operation: 'create',
    path: '/classes/MISSING1/submissions/u2_modul1',
    auth: { uid: 'u2', email: 'u2@school.id', email_verified: true },
    payload: { classId: 'MISSING1', studentId: 'u2', studentName: 'Ani', moduleKey: 'modul1', score: 90, answeredCount: 5, totalQuestions: 5, completed: true },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 1 & 11 (exists(/classes/MISSING1))'
  },
  {
    id: 11,
    name: 'Client Timestamp Forgery',
    operation: 'create',
    path: '/users/u2/quiz_progress/modul1',
    auth: { uid: 'u2', email: 'u2@school.id', email_verified: true },
    payload: { studentId: 'u2', moduleKey: 'modul1', score: 100, answeredCount: 5, totalQuestions: 5, completed: true, createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 13 (createdAt == request.time && updatedAt == request.time)'
  },
  {
    id: 12,
    name: 'Unauthorized Class Submissions List',
    operation: 'list',
    path: '/classes/EBONES8A/submissions',
    auth: { uid: 'u3', email: 'u3@school.id', email_verified: true },
    expected: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 1 & 8 (Only class teacherId, studentId owner, or Admin)'
  }
];
