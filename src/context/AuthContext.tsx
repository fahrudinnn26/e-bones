import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  deleteDoc
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType
} from '../firebase';
import {
  AccountCategory,
  ClassroomData,
  ClassSubmissionRecord,
  QuizProgressModuleKey,
  QuizProgressRecord,
  RegisteredAccountCategory,
  StudentScoreRecord,
  TeacherApprovalRecord,
  UserProfile
} from '../types';

export const ADMIN_EMAIL = 'yudhaaliefiah@gmail.com';

// Blueprint-synchronized validation constants
export const BLUEPRINT_LIMITS = {
  DISPLAY_NAME_MAX: 100,
  EMAIL_MAX: 254,
  SCHOOL_NAME_MAX: 120,
  USER_CLASS_NAME_MAX: 40,
  CLASSROOM_NAME_MAX: 80,
  CLASS_CODE_MIN: 4,
  CLASS_CODE_MAX: 20,
  CLASS_CODE_PATTERN: /^[A-Z0-9_-]+$/,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
};

const GUEST_STORAGE_KEY = 'ebones_guest_mode';
const CATEGORY_PREF_KEY = 'ebones_pending_category';

interface AuthContextValue {
  authReady: boolean;
  isSigningIn: boolean;
  authError: string | null;
  firebaseUser: User | null;
  accountCategory: AccountCategory | null;
  profile: UserProfile | null;
  isAdminUser: boolean;
  hasGlobalTeacherAccess: boolean;
  joinedClass: ClassroomData | null;
  quizProgressMap: Partial<Record<QuizProgressModuleKey, QuizProgressRecord>>;
  isAccountModalOpen: boolean;
  setIsAccountModalOpen: (open: boolean) => void;
  clearAuthError: () => void;
  signInWithCategory: (
    category: RegisteredAccountCategory,
    initialDetails?: { displayName?: string; schoolName?: string; className?: string }
  ) => Promise<void>;
  enterAsGuest: () => Promise<void>;
  logoutAccount: () => Promise<void>;
  updateProfileDetails: (details: {
    displayName: string;
    accountCategory: RegisteredAccountCategory;
    schoolName?: string;
    className?: string;
  }) => Promise<void>;
  joinClassByCode: (rawCode: string) => Promise<ClassroomData>;
  leaveClass: () => Promise<void>;
  saveQuizResult: (
    moduleKey: QuizProgressModuleKey,
    score: number,
    answeredCount: number,
    totalQuestions: number,
    completed: boolean
  ) => Promise<void>;
  createClassroom: (input: {
    classCode: string;
    className: string;
    schoolName?: string;
  }) => Promise<ClassroomData>;
  fetchTeacherClasses: () => Promise<ClassroomData[]>;
  deleteClassroom: (classCode: string) => Promise<void>;
  fetchClassSubmissions: (classCode: string) => Promise<ClassSubmissionRecord[]>;
  fetchAllStudentScores: () => Promise<StudentScoreRecord[]>;
  fetchApprovedTeachers: () => Promise<TeacherApprovalRecord[]>;
  approveTeacherByUid: (input: {
    teacherId: string;
    teacherName: string;
    schoolName?: string;
  }) => Promise<void>;
  revokeTeacherByUid: (teacherId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function clampString(val: string | undefined, maxLen: number): string {
  return (val || '').trim().slice(0, maxLen);
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [accountCategory, setAccountCategory] = useState<AccountCategory | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isApprovedTeacher, setIsApprovedTeacher] = useState<boolean>(false);
  const [joinedClass, setJoinedClass] = useState<ClassroomData | null>(null);
  const [quizProgressMap, setQuizProgressMap] = useState<
    Partial<Record<QuizProgressModuleKey, QuizProgressRecord>>
  >({});
  const [isAccountModalOpen, setIsAccountModalOpen] = useState<boolean>(false);

  const pendingSignInRef = useRef<{
    category: RegisteredAccountCategory;
    displayName?: string;
    schoolName?: string;
    className?: string;
  } | null>(null);

  const isAdminUser = Boolean(
    firebaseUser?.email === ADMIN_EMAIL && firebaseUser?.emailVerified
  );
  const hasGlobalTeacherAccess = isAdminUser || isApprovedTeacher;

  const loadUserWorkspace = useCallback(async (user: User) => {
    const userPath = `users/${user.uid}`;
    let loadedProfile: UserProfile | null = null;

    try {
      const snap = await getDoc(doc(db, 'users', user.uid));
      if (snap.exists()) {
        loadedProfile = snap.data() as UserProfile;
        if (
          pendingSignInRef.current &&
          pendingSignInRef.current.category !== loadedProfile.accountCategory
        ) {
          const nextCat = pendingSignInRef.current.category;
          const nextDisplayName =
            clampString(pendingSignInRef.current.displayName, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) ||
            loadedProfile.displayName;
          const nextSchool =
            clampString(pendingSignInRef.current.schoolName, BLUEPRINT_LIMITS.SCHOOL_NAME_MAX) ||
            loadedProfile.schoolName ||
            '';
          const nextClass =
            clampString(pendingSignInRef.current.className, BLUEPRINT_LIMITS.USER_CLASS_NAME_MAX) ||
            loadedProfile.className ||
            '';

          await updateDoc(doc(db, 'users', user.uid), {
            accountCategory: nextCat,
            displayName: nextDisplayName,
            schoolName: nextSchool,
            className: nextClass,
            updatedAt: serverTimestamp(),
          });

          loadedProfile = {
            ...loadedProfile,
            accountCategory: nextCat,
            displayName: nextDisplayName,
            schoolName: nextSchool,
            className: nextClass,
          };
        }
      } else {
        const chosenCat: RegisteredAccountCategory =
          pendingSignInRef.current?.category ||
          (localStorage.getItem(CATEGORY_PREF_KEY) as RegisteredAccountCategory) ||
          'siswa';
        const displayName =
          clampString(pendingSignInRef.current?.displayName, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) ||
          clampString(user.displayName || '', BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) ||
          (chosenCat === 'guru' ? 'Guru IPA' : 'Siswa Kelas VIII');
        const email = clampString(user.email || '', BLUEPRINT_LIMITS.EMAIL_MAX);
        const schoolName = clampString(
          pendingSignInRef.current?.schoolName,
          BLUEPRINT_LIMITS.SCHOOL_NAME_MAX
        );
        const className = clampString(
          pendingSignInRef.current?.className,
          BLUEPRINT_LIMITS.USER_CLASS_NAME_MAX
        );

        const newProfilePayload = {
          uid: user.uid,
          displayName,
          email,
          accountCategory: chosenCat,
          schoolName,
          className,
          joinedClassId: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        await setDoc(doc(db, 'users', user.uid), newProfilePayload);
        loadedProfile = {
          uid: user.uid,
          displayName,
          email,
          accountCategory: chosenCat,
          schoolName,
          className,
          joinedClassId: '',
        };
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    } finally {
      pendingSignInRef.current = null;
      localStorage.removeItem(CATEGORY_PREF_KEY);
    }

    if (loadedProfile) {
      setProfile(loadedProfile);
      setAccountCategory(loadedProfile.accountCategory);
      localStorage.removeItem(GUEST_STORAGE_KEY);
      setIsAccountModalOpen(false);

      // Check whether user is in Admin-approved teachers collection
      try {
        const teacherDoc = await getDoc(doc(db, 'teachers', user.uid));
        setIsApprovedTeacher(teacherDoc.exists());
      } catch {
        setIsApprovedTeacher(false);
      }

      // Load user's saved quiz progress
      const progressPath = `users/${user.uid}/quiz_progress`;
      try {
        const progressSnap = await getDocs(
          query(collection(db, 'users', user.uid, 'quiz_progress'), limit(20))
        );
        const map: Partial<Record<QuizProgressModuleKey, QuizProgressRecord>> = {};
        progressSnap.forEach(d => {
          const item = d.data() as QuizProgressRecord;
          map[item.moduleKey] = item;
        });
        setQuizProgressMap(map);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, progressPath);
      }

      // Load joined classroom if any
      if (loadedProfile.joinedClassId) {
        try {
          const clsSnap = await getDoc(doc(db, 'classes', loadedProfile.joinedClassId));
          if (clsSnap.exists()) {
            setJoinedClass(clsSnap.data() as ClassroomData);
          } else {
            setJoinedClass(null);
          }
        } catch {
          setJoinedClass(null);
        }
      } else {
        setJoinedClass(null);
      }
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async user => {
      setFirebaseUser(user);
      if (user) {
        try {
          await loadUserWorkspace(user);
        } catch (err) {
          setAuthError(err instanceof Error ? err.message : 'Gagal memuat profil akun.');
        }
      } else {
        setProfile(null);
        setIsApprovedTeacher(false);
        setJoinedClass(null);
        setQuizProgressMap({});
        const wasGuest = localStorage.getItem(GUEST_STORAGE_KEY) === 'true';
        if (wasGuest) {
          setAccountCategory('tamu');
          setIsAccountModalOpen(false);
        } else {
          setAccountCategory(null);
          setIsAccountModalOpen(true);
        }
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, [loadUserWorkspace]);

  const signInWithCategory = async (
    category: RegisteredAccountCategory,
    initialDetails?: { displayName?: string; schoolName?: string; className?: string }
  ) => {
    setAuthError(null);
    setIsSigningIn(true);
    pendingSignInRef.current = { category, ...initialDetails };
    localStorage.setItem(CATEGORY_PREF_KEY, category);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      pendingSignInRef.current = null;
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Proses masuk dibatalkan sebelum selesai.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError('Pop-up login diblokir oleh browser. Izinkan pop-up lalu coba lagi.');
      } else if (msg.includes('unauthorized-domain') || msg.includes('operation-not-supported')) {
        setAuthError('Login Google memerlukan domain web resmi (buka lewat Chrome). Di aplikasi APK, silakan pilih "Lanjutkan sebagai Tamu".');
      } else {
        setAuthError('Gagal masuk dengan akun Google. Jika membuka lewat APK Android, gunakan Mode Tamu atau login lewat browser Chrome.');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const enterAsGuest = async () => {
    setAuthError(null);
    if (auth.currentUser) {
      await signOut(auth);
    }
    localStorage.setItem(GUEST_STORAGE_KEY, 'true');
    setProfile(null);
    setIsApprovedTeacher(false);
    setJoinedClass(null);
    setQuizProgressMap({});
    setAccountCategory('tamu');
    setIsAccountModalOpen(false);
  };

  const logoutAccount = async () => {
    setAuthError(null);
    localStorage.removeItem(GUEST_STORAGE_KEY);
    if (auth.currentUser) {
      await signOut(auth);
    }
    setProfile(null);
    setIsApprovedTeacher(false);
    setJoinedClass(null);
    setQuizProgressMap({});
    setAccountCategory(null);
    setIsAccountModalOpen(true);
  };

  const updateProfileDetails = async (details: {
    displayName: string;
    accountCategory: RegisteredAccountCategory;
    schoolName?: string;
    className?: string;
  }) => {
    if (!auth.currentUser || !profile) {
      throw new Error('Silakan masuk dengan akun Guru atau Siswa terlebih dahulu.');
    }
    const uid = auth.currentUser.uid;
    const cleanName = clampString(details.displayName, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
    if (!cleanName) {
      throw new Error('Nama lengkap wajib diisi.');
    }
    const cleanSchool = clampString(details.schoolName, BLUEPRINT_LIMITS.SCHOOL_NAME_MAX);
    const cleanClass = clampString(details.className, BLUEPRINT_LIMITS.USER_CLASS_NAME_MAX);

    const path = `users/${uid}`;
    try {
      await updateDoc(doc(db, 'users', uid), {
        displayName: cleanName,
        accountCategory: details.accountCategory,
        schoolName: cleanSchool,
        className: cleanClass,
        updatedAt: serverTimestamp(),
      });
      setProfile(prev =>
        prev
          ? {
              ...prev,
              displayName: cleanName,
              accountCategory: details.accountCategory,
              schoolName: cleanSchool,
              className: cleanClass,
            }
          : prev
      );
      setAccountCategory(details.accountCategory);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const joinClassByCode = async (rawCode: string): Promise<ClassroomData> => {
    if (!auth.currentUser || !profile) {
      throw new Error('Silakan masuk dengan akun Siswa terlebih dahulu untuk bergabung ke kelas.');
    }
    const code = rawCode.trim().toUpperCase().slice(0, BLUEPRINT_LIMITS.CLASS_CODE_MAX);
    if (
      code.length < BLUEPRINT_LIMITS.CLASS_CODE_MIN ||
      !BLUEPRINT_LIMITS.CLASS_CODE_PATTERN.test(code)
    ) {
      throw new Error('Kode kelas harus 4–20 karakter huruf kapital, angka, strip (-), atau garis bawah (_).');
    }

    const classPath = `classes/${code}`;
    let classData: ClassroomData;
    try {
      const snap = await getDoc(doc(db, 'classes', code));
      if (!snap.exists()) {
        throw new Error(`Kelas dengan kode "${code}" tidak ditemukan. Periksa kembali kode dari Gurumu.`);
      }
      classData = snap.data() as ClassroomData;
    } catch (error) {
      if (error instanceof Error && error.message.includes('tidak ditemukan')) {
        throw error;
      }
      handleFirestoreError(error, OperationType.GET, classPath);
    }

    const userPath = `users/${auth.currentUser.uid}`;
    try {
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        joinedClassId: code,
        updatedAt: serverTimestamp(),
      });
      setProfile(prev => (prev ? { ...prev, joinedClassId: code } : prev));
      setJoinedClass(classData!);
      return classData!;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  };

  const leaveClass = async () => {
    if (!auth.currentUser || !profile) return;
    const userPath = `users/${auth.currentUser.uid}`;
    try {
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        joinedClassId: '',
        updatedAt: serverTimestamp(),
      });
      setProfile(prev => (prev ? { ...prev, joinedClassId: '' } : prev));
      setJoinedClass(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  };

  const saveQuizResult = async (
    moduleKey: QuizProgressModuleKey,
    score: number,
    answeredCount: number,
    totalQuestions: number,
    completed: boolean
  ) => {
    // Guests do not save to Firestore
    if (!auth.currentUser || !profile || accountCategory === 'tamu') return;

    const uid = auth.currentUser.uid;
    const boundedScore = Math.max(0, Math.min(100, Math.round(score)));
    const boundedTotal = Math.max(1, Math.min(100, totalQuestions));
    const boundedAnswered = Math.max(0, Math.min(boundedTotal, answeredCount));

    const studentName = clampString(profile.displayName, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) || 'Siswa';
    const studentClassName = clampString(profile.className, BLUEPRINT_LIMITS.USER_CLASS_NAME_MAX);
    const schoolName = clampString(profile.schoolName, BLUEPRINT_LIMITS.SCHOOL_NAME_MAX);
    const joinedClassId =
      profile.joinedClassId && BLUEPRINT_LIMITS.CLASS_CODE_PATTERN.test(profile.joinedClassId)
        ? profile.joinedClassId
        : '';

    // 1. Save personal quiz progress
    const progressPath = `users/${uid}/quiz_progress/${moduleKey}`;
    const progressRef = doc(db, 'users', uid, 'quiz_progress', moduleKey);
    try {
      const existingProgress = await getDoc(progressRef);
      if (existingProgress.exists()) {
        await updateDoc(progressRef, {
          score: boundedScore,
          answeredCount: boundedAnswered,
          totalQuestions: boundedTotal,
          completed,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(progressRef, {
          studentId: uid,
          moduleKey,
          score: boundedScore,
          answeredCount: boundedAnswered,
          totalQuestions: boundedTotal,
          completed,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setQuizProgressMap(prev => ({
        ...prev,
        [moduleKey]: {
          studentId: uid,
          moduleKey,
          score: boundedScore,
          answeredCount: boundedAnswered,
          totalQuestions: boundedTotal,
          completed,
        },
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, progressPath);
    }

    // 2. If Siswa, save to global PII-free student_scores so Guru spreadsheet sees all students
    if (profile.accountCategory === 'siswa') {
      const scoreDocId = `${uid}_${moduleKey}`;
      const scorePath = `student_scores/${scoreDocId}`;
      const scoreRef = doc(db, 'student_scores', scoreDocId);
      try {
        const existingScore = await getDoc(scoreRef);
        if (existingScore.exists()) {
          await updateDoc(scoreRef, {
            studentName,
            studentClassName,
            schoolName,
            joinedClassId,
            score: boundedScore,
            answeredCount: boundedAnswered,
            totalQuestions: boundedTotal,
            completed,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(scoreRef, {
            studentId: uid,
            studentName,
            studentClassName,
            schoolName,
            joinedClassId,
            moduleKey,
            score: boundedScore,
            answeredCount: boundedAnswered,
            totalQuestions: boundedTotal,
            completed,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, scorePath);
      }
    }

    // 3. If joined a classroom, sync submission to that class
    if (joinedClassId) {
      const subId = `${uid}_${moduleKey}`;
      const subPath = `classes/${joinedClassId}/submissions/${subId}`;
      const subRef = doc(db, 'classes', joinedClassId, 'submissions', subId);

      try {
        const existingSub = await getDoc(subRef);
        if (existingSub.exists()) {
          await updateDoc(subRef, {
            studentName,
            studentClassName,
            score: boundedScore,
            answeredCount: boundedAnswered,
            totalQuestions: boundedTotal,
            completed,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(subRef, {
            classId: joinedClassId,
            studentId: uid,
            studentName,
            studentClassName,
            moduleKey,
            score: boundedScore,
            answeredCount: boundedAnswered,
            totalQuestions: boundedTotal,
            completed,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        if (!msg.includes('NOT_FOUND')) {
          handleFirestoreError(error, OperationType.WRITE, subPath);
        }
      }
    }
  };

  const createClassroom = async (input: {
    classCode: string;
    className: string;
    schoolName?: string;
  }): Promise<ClassroomData> => {
    if (!auth.currentUser || !profile) {
      throw new Error('Silakan masuk dengan akun Guru terlebih dahulu.');
    }
    const cleanCode = input.classCode.trim().toUpperCase().slice(0, BLUEPRINT_LIMITS.CLASS_CODE_MAX);
    const cleanName = clampString(input.className, BLUEPRINT_LIMITS.CLASSROOM_NAME_MAX);
    const cleanSchool = clampString(input.schoolName || profile.schoolName, BLUEPRINT_LIMITS.SCHOOL_NAME_MAX);
    const cleanTeacherName = clampString(profile.displayName, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) || 'Guru IPA';

    if (
      cleanCode.length < BLUEPRINT_LIMITS.CLASS_CODE_MIN ||
      !BLUEPRINT_LIMITS.CLASS_CODE_PATTERN.test(cleanCode)
    ) {
      throw new Error('Kode kelas harus 4–20 karakter (huruf kapital A-Z, angka 0-9, strip, atau garis bawah).');
    }
    if (cleanName.length < 2) {
      throw new Error('Nama kelas minimal 2 karakter (contoh: IPA VIII-A).');
    }

    const path = `classes/${cleanCode}`;
    try {
      const existingSnap = await getDoc(doc(db, 'classes', cleanCode));
      if (existingSnap.exists()) {
        throw new Error(`Kode kelas "${cleanCode}" sudah digunakan. Pilih kode lain.`);
      }
      const payload = {
        classCode: cleanCode,
        className: cleanName,
        schoolName: cleanSchool,
        teacherId: auth.currentUser.uid,
        teacherName: cleanTeacherName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'classes', cleanCode), payload);
      return {
        classCode: cleanCode,
        className: cleanName,
        schoolName: cleanSchool,
        teacherId: auth.currentUser.uid,
        teacherName: cleanTeacherName,
      };
    } catch (error) {
      if (error instanceof Error && error.message.includes('sudah digunakan')) {
        throw error;
      }
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const fetchTeacherClasses = async (): Promise<ClassroomData[]> => {
    if (!auth.currentUser) return [];
    const uid = auth.currentUser.uid;
    const path = 'classes';
    try {
      const q = query(
        collection(db, 'classes'),
        where('teacherId', '==', uid),
        limit(30)
      );
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data() as ClassroomData);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const deleteClassroom = async (classCode: string): Promise<void> => {
    if (!auth.currentUser) return;
    const path = `classes/${classCode}`;
    try {
      await deleteDoc(doc(db, 'classes', classCode));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const fetchClassSubmissions = async (classCode: string): Promise<ClassSubmissionRecord[]> => {
    if (!auth.currentUser) return [];
    const path = `classes/${classCode}/submissions`;
    try {
      const q = query(collection(db, 'classes', classCode, 'submissions'), limit(200));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<ClassSubmissionRecord, 'id'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const fetchAllStudentScores = async (): Promise<StudentScoreRecord[]> => {
    if (!auth.currentUser || !hasGlobalTeacherAccess) return [];
    const path = 'student_scores';
    try {
      const q = query(collection(db, 'student_scores'), limit(300));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<StudentScoreRecord, 'id'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const fetchApprovedTeachers = async (): Promise<TeacherApprovalRecord[]> => {
    if (!auth.currentUser || !isAdminUser) return [];
    const path = 'teachers';
    try {
      const q = query(collection(db, 'teachers'), limit(50));
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data() as TeacherApprovalRecord);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const approveTeacherByUid = async (input: {
    teacherId: string;
    teacherName: string;
    schoolName?: string;
  }) => {
    if (!auth.currentUser || !isAdminUser) {
      throw new Error('Hanya Admin utama yang dapat memberikan akses Guru global.');
    }
    const cleanUid = input.teacherId.trim().slice(0, 128);
    const cleanName = clampString(input.teacherName, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
    const cleanSchool = clampString(input.schoolName, BLUEPRINT_LIMITS.SCHOOL_NAME_MAX);
    if (!BLUEPRINT_LIMITS.ID_PATTERN.test(cleanUid)) {
      throw new Error('Format UID Guru tidak valid.');
    }
    if (!cleanName) {
      throw new Error('Nama Guru wajib diisi.');
    }
    const path = `teachers/${cleanUid}`;
    try {
      await setDoc(doc(db, 'teachers', cleanUid), {
        teacherId: cleanUid,
        teacherName: cleanName,
        schoolName: cleanSchool,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const revokeTeacherByUid = async (teacherId: string) => {
    if (!auth.currentUser || !isAdminUser) return;
    const path = `teachers/${teacherId}`;
    try {
      await deleteDoc(doc(db, 'teachers', teacherId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        authReady,
        isSigningIn,
        authError,
        firebaseUser,
        accountCategory,
        profile,
        isAdminUser,
        hasGlobalTeacherAccess,
        joinedClass,
        quizProgressMap,
        isAccountModalOpen,
        setIsAccountModalOpen,
        clearAuthError: () => setAuthError(null),
        signInWithCategory,
        enterAsGuest,
        logoutAccount,
        updateProfileDetails,
        joinClassByCode,
        leaveClass,
        saveQuizResult,
        createClassroom,
        fetchTeacherClasses,
        deleteClassroom,
        fetchClassSubmissions,
        fetchAllStudentScores,
        fetchApprovedTeachers,
        approveTeacherByUid,
        revokeTeacherByUid,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
