import React, { useEffect, useState } from 'react';
import { useAuth, BLUEPRINT_LIMITS } from '../context/AuthContext';
import { QuizProgressModuleKey, RegisteredAccountCategory } from '../types';
import {
  X,
  GraduationCap,
  BookOpenCheck,
  UserCheck,
  User,
  LogOut,
  CheckCircle2,
  School,
  Users,
  KeyRound,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const MODULE_LABELS: { key: QuizProgressModuleKey; label: string }[] = [
  { key: 'modul1', label: 'TP 1: Komponen' },
  { key: 'modul2', label: 'TP 2: Rangka' },
  { key: 'modul3', label: 'TP 3: Sendi' },
  { key: 'modul4', label: 'TP 4: Otot' },
  { key: 'modul5', label: 'TP 5: Gangguan' },
  { key: 'ujian_akhir', label: 'Ujian Akhir' },
];

export const AccountModal: React.FC = () => {
  const {
    accountCategory,
    profile,
    joinedClass,
    quizProgressMap,
    isSigningIn,
    authError,
    clearAuthError,
    isAccountModalOpen,
    setIsAccountModalOpen,
    signInWithCategory,
    enterAsGuest,
    logoutAccount,
    updateProfileDetails,
    joinClassByCode,
    leaveClass,
  } = useAuth();

  // Editable profile fields for signed-in Guru / Siswa
  const [displayName, setDisplayName] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<RegisteredAccountCategory>('siswa');
  const [schoolName, setSchoolName] = useState<string>('');
  const [className, setClassName] = useState<string>('');
  const [classCodeInput, setClassCodeInput] = useState<string>('');
  const [savingProfile, setSavingProfile] = useState<boolean>(false);
  const [joiningClass, setJoiningClass] = useState<boolean>(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setSelectedRole(profile.accountCategory);
      setSchoolName(profile.schoolName || '');
      setClassName(profile.className || '');
    }
    setFeedbackMsg(null);
  }, [profile, isAccountModalOpen]);

  if (!isAccountModalOpen) return null;

  const canClose = accountCategory !== null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);
    setSavingProfile(true);
    try {
      await updateProfileDetails({
        displayName,
        accountCategory: selectedRole,
        schoolName,
        className,
      });
      setFeedbackMsg({
        type: 'success',
        text: `Profil berhasil disimpan sebagai akun ${selectedRole === 'guru' ? 'Guru' : 'Siswa'}.`,
      });
    } catch (err) {
      setFeedbackMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal menyimpan profil.',
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleJoinClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);
    setJoiningClass(true);
    try {
      const cls = await joinClassByCode(classCodeInput);
      setClassCodeInput('');
      setFeedbackMsg({
        type: 'success',
        text: `Berhasil bergabung ke kelas ${cls.className} (Guru: ${cls.teacherName}).`,
      });
    } catch (err) {
      setFeedbackMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal bergabung ke kelas.',
      });
    } finally {
      setJoiningClass(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1E2C3A]/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-[#DFE3E6] max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl my-auto overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-[#DFE3E6] flex items-center justify-between bg-[#F9F9F7]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#4E6C54] flex items-center justify-center border border-[#6B8E73]/30">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#6B8E73] uppercase tracking-wider">
                Sistem Akun E-bones • 3 Kategori Pengguna
              </span>
              <h2 className="text-lg font-bold text-[#1E2C3A]">
                {profile
                  ? 'Kelola Profil & Kategori Akun'
                  : accountCategory === 'tamu'
                  ? 'Mode Tamu Aktif • Pilih Akun Guru atau Siswa'
                  : 'Selamat Datang di E-bones — Pilih Kategori Akun'}
              </h2>
            </div>
          </div>

          {canClose && (
            <button
              type="button"
              onClick={() => setIsAccountModalOpen(false)}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              aria-label="Tutup jendela akun"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {authError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
              <button
                type="button"
                onClick={clearAuthError}
                className="text-red-700 font-bold hover:underline"
              >
                Tutup
              </button>
            </div>
          )}

          {feedbackMsg && (
            <div
              className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                feedbackMsg.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              {feedbackMsg.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              )}
              <span>{feedbackMsg.text}</span>
            </div>
          )}

          {/* Signed-In User View (Guru or Siswa) */}
          {profile ? (
            <div className="space-y-6">
              {/* Active Identity Card */}
              <div className="bg-[#F9F9F7] rounded-xl border border-[#DFE3E6] p-4 flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white shadow-xs ${
                      profile.accountCategory === 'guru' ? 'bg-[#1E2C3A]' : 'bg-[#4E6C54]'
                    }`}
                  >
                    {profile.accountCategory === 'guru' ? (
                      <GraduationCap className="w-6 h-6 text-amber-300" />
                    ) : (
                      <BookOpenCheck className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-base text-[#1E2C3A]">{profile.displayName}</h3>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                          profile.accountCategory === 'guru'
                            ? 'bg-[#1E2C3A] text-white'
                            : 'bg-[#EBF2EC] text-[#4E6C54] border border-[#6B8E73]/40'
                        }`}
                      >
                        Akun {profile.accountCategory === 'guru' ? 'Guru' : 'Siswa'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{profile.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={enterAsGuest}
                    className="px-3 py-1.5 rounded-lg border border-[#DFE3E6] bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    Pindah ke Mode Tamu
                  </button>
                  <button
                    type="button"
                    onClick={logoutAccount}
                    className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-bold text-red-700 flex items-center gap-1.5 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Keluar
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Profile Edit Form */}
                <form
                  onSubmit={handleSaveProfile}
                  className="bg-white rounded-xl border border-[#DFE3E6] p-5 space-y-4"
                >
                  <h4 className="text-sm font-bold text-[#1E2C3A] flex items-center gap-2">
                    <User className="w-4 h-4 text-[#6B8E73]" />
                    Pengaturan Identitas & Kategori Akun
                  </h4>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Kategori Akun
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedRole('siswa')}
                        className={`p-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          selectedRole === 'siswa'
                            ? 'bg-[#EBF2EC] border-[#4E6C54] text-[#4E6C54]'
                            : 'bg-[#F9F9F7] border-[#DFE3E6] text-slate-600'
                        }`}
                      >
                        <BookOpenCheck className="w-4 h-4" />
                        Siswa
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedRole('guru')}
                        className={`p-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          selectedRole === 'guru'
                            ? 'bg-[#1E2C3A] border-[#1E2C3A] text-white'
                            : 'bg-[#F9F9F7] border-[#DFE3E6] text-slate-600'
                        }`}
                      >
                        <GraduationCap className="w-4 h-4" />
                        Guru
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="profile-display-name"
                      className="text-xs font-semibold text-slate-700 block mb-1"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="profile-display-name"
                      type="text"
                      required
                      maxLength={BLUEPRINT_LIMITS.DISPLAY_NAME_MAX}
                      value={displayName}
                      onChange={e => setDisplayName(e.target.value)}
                      placeholder="Masukkan nama lengkap..."
                      className="w-full text-xs px-3 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] focus:bg-white focus:outline-none focus:border-[#6B8E73]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="profile-school-name"
                        className="text-xs font-semibold text-slate-700 block mb-1"
                      >
                        Nama Sekolah
                      </label>
                      <input
                        id="profile-school-name"
                        type="text"
                        maxLength={BLUEPRINT_LIMITS.SCHOOL_NAME_MAX}
                        value={schoolName}
                        onChange={e => setSchoolName(e.target.value)}
                        placeholder="Contoh: SMPN 1 Nusantara"
                        className="w-full text-xs px-3 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] focus:bg-white focus:outline-none focus:border-[#6B8E73]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="profile-class-name"
                        className="text-xs font-semibold text-slate-700 block mb-1"
                      >
                        {selectedRole === 'guru' ? 'Mata Pelajaran / Kelas Ampu' : 'Kelas'}
                      </label>
                      <input
                        id="profile-class-name"
                        type="text"
                        maxLength={BLUEPRINT_LIMITS.USER_CLASS_NAME_MAX}
                        value={className}
                        onChange={e => setClassName(e.target.value)}
                        placeholder={selectedRole === 'guru' ? 'IPA Kelas VIII' : 'VIII-A'}
                        className="w-full text-xs px-3 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] focus:bg-white focus:outline-none focus:border-[#6B8E73]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="w-full py-2.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                  >
                    {savingProfile && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Simpan Perubahan Profil</span>
                  </button>
                </form>

                {/* Right Panel: Classroom Link (Siswa) & Saved Progress */}
                <div className="space-y-4">
                  {/* Join Classroom Section */}
                  <div className="bg-white rounded-xl border border-[#DFE3E6] p-5 space-y-3">
                    <h4 className="text-sm font-bold text-[#1E2C3A] flex items-center gap-2">
                      <School className="w-4 h-4 text-[#6B8E73]" />
                      Hubungkan Nilai ke Kelas Guru
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {profile.accountCategory === 'guru'
                        ? 'Sebagai Guru, Anda dapat membuat dan mengelola kode kelas melalui tab Dashboard Guru.'
                        : 'Masukkan Kode Kelas dari Gurumu agar hasil kuis Modul 1–5 dan Ujian Akhir otomatis terkirim ke rekap Guru.'}
                    </p>

                    {joinedClass ? (
                      <div className="p-3 rounded-lg bg-[#EBF2EC] border border-[#6B8E73]/40 flex items-center justify-between gap-3">
                        <div className="text-xs">
                          <span className="font-bold text-[#4E6C54] block">
                            Terhubung ke Kelas: {joinedClass.className} ({joinedClass.classCode})
                          </span>
                          <span className="text-[11px] text-slate-600">
                            Pengampu: {joinedClass.teacherName}
                            {joinedClass.schoolName ? ` • ${joinedClass.schoolName}` : ''}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={leaveClass}
                          className="text-[11px] font-bold text-red-700 hover:underline shrink-0"
                        >
                          Keluar Kelas
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleJoinClass} className="flex gap-2">
                        <div className="relative flex-1">
                          <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={classCodeInput}
                            onChange={e => setClassCodeInput(e.target.value.toUpperCase())}
                            maxLength={BLUEPRINT_LIMITS.CLASS_CODE_MAX}
                            placeholder="Contoh: EBONES8A"
                            className="w-full text-xs pl-8 pr-3 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] focus:bg-white focus:outline-none focus:border-[#6B8E73] uppercase font-mono"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={joiningClass || classCodeInput.trim().length < 4}
                          className="px-4 py-2 rounded-lg bg-[#1E2C3A] hover:bg-slate-800 text-white text-xs font-bold transition-colors disabled:opacity-50"
                        >
                          {joiningClass ? 'Memproses...' : 'Gabung'}
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Personal Saved Scores Summary */}
                  <div className="bg-white rounded-xl border border-[#DFE3E6] p-5">
                    <h4 className="text-sm font-bold text-[#1E2C3A] flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      Rekap Nilai Tersimpan di Akun
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {MODULE_LABELS.map(item => {
                        const rec = quizProgressMap[item.key];
                        return (
                          <div
                            key={item.key}
                            className={`p-2.5 rounded-lg border text-xs ${
                              rec?.completed
                                ? 'bg-[#EBF2EC]/70 border-[#6B8E73]/40'
                                : 'bg-[#F9F9F7] border-[#DFE3E6]'
                            }`}
                          >
                            <span className="text-[10px] font-semibold text-slate-500 block">
                              {item.label}
                            </span>
                            <span className="font-bold text-sm text-[#1E2C3A]">
                              {rec ? `${rec.score}/100` : 'Belum ada'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* 3-Category Account Selector Cards (Not signed in or currently Guest) */
            <div className="space-y-4">
              {accountCategory === 'tamu' && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>
                      Saat ini Anda menggunakan <strong>Akun Tamu</strong>. Masuk dengan akun Google sebagai{' '}
                      <strong>Guru</strong> atau <strong>Siswa</strong> untuk menyimpan progres dan terhubung ke kelas.
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. KATEGORI GURU */}
                <div className="rounded-2xl border-2 border-[#1E2C3A]/20 bg-[#F9F9F7] p-5 flex flex-col justify-between hover:border-[#1E2C3A] transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-[#1E2C3A] text-amber-300 flex items-center justify-center shadow-xs">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-[#1E2C3A] text-white uppercase tracking-wider">
                        Kategori 1 • Pendidik
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#1E2C3A]">Akun Guru</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Didesain untuk guru IPA guna mengelola pembelajaran kelas secara terstruktur.
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[11px] text-slate-700">
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6C54] shrink-0 mt-0.5" />
                        <span>Akses <strong>Dashboard Guru</strong> & buat Kode Kelas</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6C54] shrink-0 mt-0.5" />
                        <span>Tabel <strong>Spreadsheet</strong> nilai siswa (Excel/CSV/Google Sheets)</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6C54] shrink-0 mt-0.5" />
                        <span>Buka pedoman kunci jawaban lengkap</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => signInWithCategory('guru')}
                    className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#1E2C3A] hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors disabled:opacity-60"
                  >
                    {isSigningIn ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <GraduationCap className="w-4 h-4 text-amber-300" />
                    )}
                    <span>Masuk sebagai Guru (Google)</span>
                  </button>
                </div>

                {/* 2. KATEGORI SISWA */}
                <div className="rounded-2xl border-2 border-[#4E6C54]/30 bg-[#EBF2EC]/40 p-5 flex flex-col justify-between hover:border-[#4E6C54] transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-[#4E6C54] text-white flex items-center justify-center shadow-xs">
                        <BookOpenCheck className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-[#EBF2EC] text-[#4E6C54] border border-[#6B8E73]/40 uppercase tracking-wider">
                        Kategori 2 • Peserta Didik
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#1E2C3A]">Akun Siswa</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Untuk siswa SMP Kelas VIII yang mengerjakan materi dan evaluasi formatif.
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[11px] text-slate-700">
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6C54] shrink-0 mt-0.5" />
                        <span>Simpan progres & skor TP 1–TP 5 otomatis</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6C54] shrink-0 mt-0.5" />
                        <span>Gabung kelas via Kode Guru untuk kirim nilai</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6C54] shrink-0 mt-0.5" />
                        <span>Terbitkan sertifikat kelulusan bernama resmi</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => signInWithCategory('siswa')}
                    className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors disabled:opacity-60"
                  >
                    {isSigningIn ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <BookOpenCheck className="w-4 h-4" />
                    )}
                    <span>Masuk sebagai Siswa (Google)</span>
                  </button>
                </div>

                {/* 3. KATEGORI TAMU */}
                <div className="rounded-2xl border-2 border-[#DFE3E6] bg-white p-5 flex flex-col justify-between hover:border-amber-400 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-300">
                        <UserCheck className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-900 border border-amber-200 uppercase tracking-wider">
                        Kategori 3 • Pengunjung
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#1E2C3A]">Akun Tamu</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Akses cepat tanpa login untuk eksplorasi mandiri dan uji coba laboratorium.
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[11px] text-slate-700">
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>Langsung masuk tanpa akun Google</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>Jelajahi Model 3D, Modul 1–5, & latihan soal</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="text-slate-500">Progres bersifat sementara (tidak tersimpan)</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={enterAsGuest}
                    className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#F9F9F7] hover:bg-amber-50 border border-[#DFE3E6] hover:border-amber-400 text-[#1E2C3A] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Lanjutkan sebagai Tamu</span>
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
