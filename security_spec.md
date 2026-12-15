# E-bones Security Specification (Phase 0: Payload-First TDD)

## 1. Data Invariants
1. **PII Isolation (`users/{userId}`)**: Email and user profile records are private to `request.auth.uid == userId` or verified Admin (`yudhaaliefiah@gmail.com`). No unverified user or cross-user read is allowed.
2. **No Self-Assigned Cross-User Privilege**: Selecting `accountCategory: "guru"` in a user profile only configures personal UI tabs. Reading another student's submissions in `classes/{classId}/submissions` is strictly gated on `get(/databases/$(database)/documents/classes/$(classId)).data.teacherId == request.auth.uid` or `isAdmin()`.
3. **Classroom Ownership (`classes/{classId}`)**: Only the verified creator (`teacherId == request.auth.uid`) can create, list, update, or delete a classroom. Document ID `{classId}` must equal `classCode` (`^[A-Z0-9_-]{4,20}$`).
4. **Master Gate (`quiz_progress` & `submissions`)**:
   - `/users/{userId}/quiz_progress/{moduleKey}` requires parent `/users/$(userId)` to exist and `studentId == request.auth.uid`.
   - `/classes/{classId}/submissions/{submissionId}` requires parent `/classes/$(classId)` to exist and `studentId == request.auth.uid`, with `classId == classId` path binding.
5. **Temporal Integrity & Immutability**: All `create` writes must set `createdAt == request.time && updatedAt == request.time`. All `update` writes must keep `createdAt == existing().createdAt` and immutable owner IDs (`uid`, `teacherId`, `studentId`, `classId`, `moduleKey`), and set `updatedAt == request.time`.
6. **Strict Schema Enforcement**: Every write validates `keys().hasAll(...)` and `keys().hasOnly(...)` as well as exact types, number bounds (`score` 0–100), and string `.size()` limits.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated Profile Read/Write**: Read or write `/users/u1` with `auth == null`.
2. **Unverified Email Spoof**: Write `/users/u1` with `email_verified: false`.
3. **Admin Spoof via Unverified Email**: Attempt list on `/users` with `email: "yudhaaliefiah@gmail.com"` and `email_verified: false`.
4. **Cross-User PII Read**: Authenticated student `u2` tries `get` on `/users/u1`.
5. **Shadow / Ghost Field Injection**: User `u1` creates `/users/u1` with extra field `isAdmin: true`.
6. **Identity Spoofing on Profile**: User `u1` creates `/users/u1` with `uid: "u2"`.
7. **ID Poisoning**: User `u1` tries creating `/classes/` with a 200-character junk `classId`.
8. **Blanket Class Listing**: Student `u2` runs `list` on `/classes` without `teacherId == u2` filter.
9. **Classroom Hijack Update**: Student `u2` tries updating `teacherId` on `/classes/EBONES8A`.
10. **Orphaned Submission**: Student `u2` creates `/classes/NONEXISTENT/submissions/u2_modul1` when `/classes/NONEXISTENT` does not exist.
11. **Timestamp Forgery**: Student `u2` creates `/users/u2/quiz_progress/modul1` with `createdAt` set to a past client date instead of `request.time`.
12. **Teacher Submission Snooping**: Unauthorized user `u3` (not `teacherId` of `EBONES8A` and not `studentId`) tries `list` on `/classes/EBONES8A/submissions`.
