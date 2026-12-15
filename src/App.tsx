/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ModuleId } from './types';
import { MUSCLE_TYPES } from './data/labData';
import { SkeletonViewer } from './components/SkeletonViewer';
import { Skeleton3DViewer } from './components/Skeleton3DViewer';
import { JointInspector } from './components/JointInspector';
import { JointClassificationCards } from './components/JointClassificationCards';
import { ElbowSimulator } from './components/ElbowSimulator';
import { DisorderStudy } from './components/DisorderStudy';
import { QuizHub, QuizModuleKey } from './components/QuizHub';
import { CPTPModal } from './components/CPTPModal';
import { GlossaryModal } from './components/GlossaryModal';
import { FinalExamModal } from './components/FinalExamModal';
import { AccountModal } from './components/AccountModal';
import { TeacherDashboard } from './components/TeacherDashboard';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useAuth } from './context/AuthContext';
import ergonomicSittingImg from './assets/images/ergonomic_sitting_1794803971994.jpg';
import ergonomicBackpackImg from './assets/images/ergonomic_backpack_1794803973870.jpg';
import sunlightExerciseImg from './assets/images/sunlight_exercise_1794803973584.jpg';
import healthyBoneFoodImg from './assets/images/healthy_bone_food_1794804534670.jpg';
import goodSleepPostureImg from './assets/images/good_sleep_posture_1794804536080.jpg';
import {
  Bone,
  Layers,
  Compass,
  Activity,
  ShieldAlert,
  Award,
  BookOpen,
  BookA,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Box,
  CheckSquare,
  GraduationCap,
  BookOpenCheck,
  UserCheck
} from 'lucide-react';

export default function App() {
  const { accountCategory, profile, joinedClass, setIsAccountModalOpen } = useAuth();
  const [activeTab, setActiveTab] = useState<ModuleId>('modul1');
  const [activeQuizModule, setActiveQuizModule] = useState<QuizModuleKey>('modul1');
  const [activePillar, setActivePillar] = useState<'tulang' | 'sendi' | 'otot'>('tulang');

  // Modals state
  const [isCPTPOpen, setIsCPTPOpen] = useState<boolean>(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isFinalExamOpen, setIsFinalExamOpen] = useState<boolean>(false);

  useEffect(() => {
    if (activeTab === 'dashboard_guru' && accountCategory !== 'guru') {
      setActiveTab('modul1');
    }
  }, [activeTab, accountCategory]);

  return (
    <div className="min-h-screen bg-[#F9F9F7] text-[#1E2C3A] flex flex-col font-sans selection:bg-[#EBF2EC] selection:text-[#4E6C54]">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#DFE3E6] shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] border border-[#6B8E73]/30 flex items-center justify-center text-[#4E6C54]">
              <Bone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#EBF2EC] text-[#4E6C54] tracking-wide uppercase">
                  IPA Kelas VIII • Fase D (Kurikulum Merdeka)
                </span>
                <span className="hidden sm:inline-block text-[11px] text-slate-400 font-mono">
                  Sistem Gerak Manusia
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-[#1E2C3A] tracking-tight leading-tight">
                E-bones: Sistem Rangka dan Persendian
              </h1>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setIsCPTPOpen(true)}
              className="px-3 py-1.5 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] hover:bg-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#6B8E73]" />
              <span className="hidden sm:inline">Pedoman</span> CP & TP
            </button>
            <button
              type="button"
              onClick={() => setIsGlossaryOpen(true)}
              className="px-3 py-1.5 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] hover:bg-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <BookA className="w-3.5 h-3.5 text-[#3B5F7D]" />
              <span className="hidden sm:inline">Kamus</span> Glosarium
            </button>
            <button
              type="button"
              onClick={() => setIsFinalExamOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden md:inline">Evaluasi & Sertifikat</span>
              <span className="md:hidden">Ujian</span>
            </button>

            <PWAInstallButton />

            {/* Account Category Pill (Guru / Siswa / Tamu) */}
            <button
              type="button"
              onClick={() => setIsAccountModalOpen(true)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs ${
                accountCategory === 'guru'
                  ? 'bg-[#1E2C3A] text-white border-[#1E2C3A] hover:bg-slate-800'
                  : accountCategory === 'siswa'
                  ? 'bg-[#EBF2EC] text-[#4E6C54] border-[#6B8E73]/50 hover:bg-[#DDE9DF]'
                  : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
              }`}
              title="Kelola akun Guru, Siswa, atau Tamu"
            >
              {accountCategory === 'guru' ? (
                <>
                  <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
                  <span>Guru: {profile?.displayName?.split(' ')[0] || 'Akun'}</span>
                </>
              ) : accountCategory === 'siswa' ? (
                <>
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  <span>
                    Siswa: {profile?.displayName?.split(' ')[0] || 'Akun'}
                    {joinedClass ? ` • ${joinedClass.classCode}` : ''}
                  </span>
                </>
              ) : (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-amber-700" />
                  <span>{accountCategory === 'tamu' ? 'Mode Tamu' : 'Pilih Akun'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Stepper Navigation Tabs */}
        <nav className="max-w-6xl mx-auto px-4 flex gap-1.5 overflow-x-auto pb-2 pt-1 border-t border-slate-100 scrollbar-thin">
          <button
            type="button"
            onClick={() => setActiveTab('model3d')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
              activeTab === 'model3d'
                ? 'bg-[#4E6C54] text-white border-[#4E6C54] shadow-xs'
                : 'text-[#4E6C54] border-[#6B8E73]/40 bg-[#EBF2EC]/70 hover:bg-[#EBF2EC]'
            }`}
          >
            <Box className="w-3.5 h-3.5 text-amber-300" />
            <span>Model 3D Rangka & Sendi (360°)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('modul1')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'modul1'
                ? 'bg-[#1E2C3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#1E2C3A] hover:bg-slate-100'
            }`}
          >
            <Bone className="w-3.5 h-3.5" />
            1. Komponen & Fungsi
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('modul2')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'modul2'
                ? 'bg-[#1E2C3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#1E2C3A] hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            2. Aksial & Apendikular
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('modul3')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'modul3'
                ? 'bg-[#1E2C3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#1E2C3A] hover:bg-slate-100'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            3. Ragam Persendian
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('modul4')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'modul4'
                ? 'bg-[#1E2C3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#1E2C3A] hover:bg-slate-100'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            4. Otot & Kerja Siku
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('modul5')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'modul5'
                ? 'bg-[#1E2C3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#1E2C3A] hover:bg-slate-100'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            5. Gangguan & Upaya
          </button>

          <div className="h-6 w-px bg-slate-200 self-center mx-1 shrink-0" />

          <button
            type="button"
            onClick={() => setActiveTab('evaluasi')}
            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
              activeTab === 'evaluasi'
                ? 'bg-[#D96B5B] text-white border-[#D96B5B] shadow-xs ring-2 ring-[#D96B5B]/30'
                : 'text-[#D96B5B] border-[#D96B5B]/40 bg-[#D96B5B]/10 hover:bg-[#D96B5B]/20 font-extrabold'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Halaman Soal & Evaluasi</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#D96B5B]/20 border border-[#D96B5B]/40">
              5 Modul
            </span>
          </button>

          {accountCategory === 'guru' && (
            <button
              type="button"
              onClick={() => setActiveTab('dashboard_guru')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                activeTab === 'dashboard_guru'
                  ? 'bg-[#1E2C3A] text-amber-300 border-[#1E2C3A] shadow-xs'
                  : 'text-[#1E2C3A] border-[#1E2C3A]/30 bg-amber-50/70 hover:bg-amber-100/70'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Dashboard Guru</span>
            </button>
          )}
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl w-full mx-auto px-4 py-6 flex-1">
        {/* ========================================================
            TAB SPESIAL: MODEL 3D RANGKA & PERSENDIAN (360 DEGREE)
           ======================================================== */}
        {activeTab === 'model3d' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider flex items-center gap-1.5">
                  <Box className="w-4 h-4 text-amber-500" />
                  Model Visual 3D Interaktif
                </span>
                <h2 className="text-2xl font-bold text-[#1E2C3A] mt-0.5">
                  Model 3D Rangka Tulang & Persendian Manusia (360°)
                </h2>
                <p className="text-xs text-slate-500 mt-1 max-w-3xl">
                  Putar bebas model kerangka manusia ke segala sudut. Klik pada titik-titik lingkaran interaktif untuk
                  melihat nama tulang, nama persendian, klasifikasi anatomi, dan fungsinya secara komprehensif.
                </p>
              </div>

              {/* Shortcut buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('modul2')}
                  className="px-3 py-1.5 rounded-lg border border-[#DFE3E6] bg-white text-xs font-bold text-slate-700 hover:bg-[#F9F9F7]"
                >
                  Buka Modul 2 (Aksial vs Apendikular)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('modul3')}
                  className="px-3 py-1.5 rounded-lg border border-[#DFE3E6] bg-white text-xs font-bold text-slate-700 hover:bg-[#F9F9F7]"
                >
                  Buka Modul 3 (Kinematika Sendi)
                </button>
              </div>
            </div>

            {/* Render 3D Skeleton & Joint Viewer */}
            <Skeleton3DViewer />

            {/* Quick Summary Cards below 3D */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-[#DFE3E6] text-xs">
                <div className="flex items-center gap-2 font-bold text-[#4E6C54] mb-1">
                  <span className="w-3 h-3 rounded-full bg-[#4E6C54]" />
                  Rangka Aksial (~80 Tulang)
                </div>
                <p className="text-slate-600">
                  Membentuk poros tubuh simetris: Tengkorak, Ruas Tulang Belakang, Tulang Dada, dan Sangkar Rusuk yang melindungi organ vital sentral.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#DFE3E6] text-xs">
                <div className="flex items-center gap-2 font-bold text-[#3B5F7D] mb-1">
                  <span className="w-3 h-3 rounded-full bg-[#3B5F7D]" />
                  Rangka Apendikular (~126 Tulang)
                </div>
                <p className="text-slate-600">
                  Anggota gerak dan gelang penyangganya: Gelang bahu, Lengan & Tangan, Gelang panggul, serta Tungkai & Kaki untuk lokomosi.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#DFE3E6] text-xs">
                <div className="flex items-center gap-2 font-bold text-[#D96B5B] mb-1">
                  <span className="w-3 h-3 rounded-full bg-[#D96B5B]" />
                  Titik-Titik Persendian Tubuh
                </div>
                <p className="text-slate-600">
                  Meliputi sendi peluru (bahu & panggul), sendi engsel (siku & lutut), sendi putar (leher), sendi sutura mati, dan amfiartrosis cakram vertebra.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            MODUL 1: KOMPONEN SISTEM GERAK & FUNGSI RANGKA (TP 1)
           ======================================================== */}
        {activeTab === 'modul1' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                Modul 1 • Capaian Pembelajaran TP 1
              </span>
              <h2 className="text-2xl font-bold text-[#1E2C3A] mt-0.5">
                Komponen Sistem Gerak & 5 Fungsi Utama Rangka
              </h2>
              <p className="text-xs text-slate-500 mt-1 max-w-3xl">
                Memahami hubungan mekanis antara tulang, persendian, dan jaringan otot sebagai kesatuan sistem lokomosi,
                serta 5 fungsi esensial rangka dalam memelihara homeostasis tubuh.
              </p>
            </div>

            {/* 3 Pilar Sistem Gerak Interaktif */}
            <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
              <h3 className="text-base font-bold text-[#1E2C3A] mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6B8E73]" />
                Tiga Pilar Utama Sistem Gerak Manusia
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Klik salah satu pilar di bawah untuk membedah peran biologis dan mekanisnya:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => setActivePillar('tulang')}
                  className={`p-4 rounded-xl text-left border transition-all ${
                    activePillar === 'tulang'
                      ? 'bg-[#EBF2EC] border-[#6B8E73] shadow-xs'
                      : 'bg-[#F9F9F7] border-[#DFE3E6] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">🦴</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                      Alat Gerak Pasif
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">1. Tulang (Osteo)</h4>
                  <p className="text-xs text-slate-500 mt-1">Struktur keras berkalsium penopang bentuk tubuh.</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePillar('sendi')}
                  className={`p-4 rounded-xl text-left border transition-all ${
                    activePillar === 'sendi'
                      ? 'bg-[#EBF2EC] border-[#6B8E73] shadow-xs'
                      : 'bg-[#F9F9F7] border-[#DFE3E6] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">🔗</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                      Artikulasi Fleksibel
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">2. Sendi (Artikulasi)</h4>
                  <p className="text-xs text-slate-500 mt-1">Titik temu penghubung dua tulang atau lebih.</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePillar('otot')}
                  className={`p-4 rounded-xl text-left border transition-all ${
                    activePillar === 'otot'
                      ? 'bg-[#EBF2EC] border-[#6B8E73] shadow-xs'
                      : 'bg-[#F9F9F7] border-[#DFE3E6] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">💪</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                      Alat Gerak Aktif
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">3. Otot (Muskulus)</h4>
                  <p className="text-xs text-slate-500 mt-1">Jaringan kontraktil yang memendek menghasilkan gaya.</p>
                </button>
              </div>

              {/* Active Pillar Explanation */}
              <div className="p-4 rounded-xl bg-[#F9F9F7] border-l-4 border-[#6B8E73] text-xs leading-relaxed">
                {activePillar === 'tulang' && (
                  <div>
                    <h5 className="font-bold text-[#1E2C3A] text-sm mb-1">
                      Peranan Mekanis Tulang sebagai Alat Gerak Pasif
                    </h5>
                    <p className="text-slate-700">
                      Tulang disebut alat gerak pasif karena sel-sel penyusun matriks tulang (osteosit) tidak dapat berkontraksi atau memendek sendiri. Tulang hanya dapat digerakkan apabila ditarik oleh kontraksi tendon otot rangka. Namun demikian, tulang hidup merupakan jaringan vaskular dinamis yang secara konstan merombak dan memperbarui matriks kalsium fosfatnya.
                    </p>
                  </div>
                )}
                {activePillar === 'sendi' && (
                  <div>
                    <h5 className="font-bold text-[#1E2C3A] text-sm mb-1">
                      Peranan Sendi sebagai Engsel & Peredam Tekanan
                    </h5>
                    <p className="text-slate-700">
                      Sendi (artikulasi) memungkinkan dua segmen tulang kaku bertemu tanpa saling menghancurkan saat digerakkan. Sendi gerak dilengkapi kapsul sendi, bantalan tulang rawan hialin yang sangat halus, ligamen elastis pencegah dislokasi, serta pelumas cairan sinovial yang mengurangi friksi gesekan mendekati nol.
                    </p>
                  </div>
                )}
                {activePillar === 'otot' && (
                  <div>
                    <h5 className="font-bold text-[#1E2C3A] text-sm mb-1">
                      Peranan Otot sebagai Mesin Kontraksi Aktif
                    </h5>
                    <p className="text-slate-700">
                      Otot rangka adalah alat gerak aktif sejati karena memiliki kemampuan kontraktibilitas (memendek dan menebal saat dirangsang impuls saraf motorik) dan elastisitas (kembali ke ukuran semula saat relaksasi). Otot mengubah energi kimiawi (ATP) menjadi kerja mekanis berupa gaya tarik pada tulang melalui jaringan ikat kolagen padat (tendon).
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* 5 Fungsi Utama Rangka Tubuh */}
            <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
              <h3 className="text-base font-bold text-[#1E2C3A] mb-1">
                Lima Fungsi Utama Sistem Rangka Tubuh
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Tulang tidak sekadar rangka statis, melainkan organ multi-fungsi vital bagi kelangsungan hidup:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] text-xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EBF2EC] text-[#4E6C54] font-bold flex items-center justify-center mb-2">
                    1
                  </div>
                  <h5 className="font-bold text-slate-900 mb-1">Pemberi Bentuk & Penopang</h5>
                  <p className="text-slate-600">
                    Mempertahankan postur tegak tubuh melawan gaya gravitasi bumi dan memberikan kerangka dasar proporsi wajah serta postur tubuh.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] text-xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EBF2EC] text-[#4E6C54] font-bold flex items-center justify-center mb-2">
                    2
                  </div>
                  <h5 className="font-bold text-slate-900 mb-1">Pelindung Organ Vital Lunak</h5>
                  <p className="text-slate-600">
                    Tengkorak membungkus jaringan otak; sangkar rusuk dan tulang dada memagari jantung serta paru-paru; gelang panggul menopang organ reproduksi.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] text-xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EBF2EC] text-[#4E6C54] font-bold flex items-center justify-center mb-2">
                    3
                  </div>
                  <h5 className="font-bold text-slate-900 mb-1">Tempat Pelekatan Otot Rangka</h5>
                  <p className="text-slate-600">
                    Menyediakan tuberositas dan fosa sebagai titik jangkar bagi tendon otot lurik untuk menghasilkan momen gaya gerak lengan dan kaki.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] text-xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EBF2EC] text-[#4E6C54] font-bold flex items-center justify-center mb-2">
                    4
                  </div>
                  <h5 className="font-bold text-slate-900 mb-1">Tempat Hematopoiesis (Sel Darah)</h5>
                  <p className="text-slate-600">
                    Sumsum merah (red bone marrow) di dalam tulang spons secara aktif memproduksi eritrosit, leukosit, dan trombosit setiap detik.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] text-xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EBF2EC] text-[#4E6C54] font-bold flex items-center justify-center mb-2">
                    5
                  </div>
                  <h5 className="font-bold text-slate-900 mb-1">Cadangan Mineral Kalsium & Fosfat</h5>
                  <p className="text-slate-600">
                    Gudang penyimpan 99% kalsium tubuh. Kalsium dilepas ke pembuluh darah saat dibutuhkan untuk konduksi saraf dan pembekuan darah.
                  </p>
                </div>
              </div>
            </div>

            {/* Callout Menuju Halaman Khusus Soal Modul 1 */}
            <div className="bg-gradient-to-r from-white to-[#EBF2EC]/70 rounded-xl border border-[#6B8E73]/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#4E6C54] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#4E6C54] uppercase tracking-wider block">
                    Materi Selesai • Uji Pemahaman TP 1
                  </span>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">
                    Siap Menguji Pemahaman Komponen & Fungsi Sistem Gerak?
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Soal formatif dipisahkan di Halaman Khusus Soal agar belajar materi lebih fokus.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveQuizModule('modul1');
                  setActiveTab('evaluasi');
                }}
                className="px-4 py-2.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
              >
                <span>Kerjakan Soal Modul 1</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            MODUL 2: RANGKA AKSIAL & APENDIKULAR (TP 2)
           ======================================================== */}
        {activeTab === 'modul2' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                  Modul 2 • Capaian Pembelajaran TP 2
                </span>
                <h2 className="text-2xl font-bold text-[#1E2C3A] mt-0.5">
                  Pengamatan Rangka Aksial vs Rangka Apendikular
                </h2>
                <p className="text-xs text-slate-500 mt-1 max-w-3xl">
                  Eksplorasi pembagian 206 tulang tubuh manusia ke dalam kelompok sumbu aksial pelindung organ (± 80 tulang)
                  dan kelompok anggota gerak apendikular (± 126 tulang).
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('model3d')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EBF2EC] text-[#4E6C54] hover:bg-[#4E6C54] hover:text-white transition-all text-xs font-bold border border-[#6B8E73]/40 shadow-xs"
              >
                <Box className="w-4 h-4 text-amber-500" />
                Buka Model 3D Rangka & Sendi (360°)
              </button>
            </div>

            {/* Interactive Skeleton SVG & Inspector */}
            <SkeletonViewer />

            {/* Comparison Matrix Table */}
            <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs overflow-hidden">
              <h3 className="text-base font-bold text-[#1E2C3A] mb-3">
                Matriks Perbandingan Anatomi Rangka Aksial dan Apendikular
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#EBF2EC] text-[#1E2C3A] border-b border-[#DFE3E6]">
                      <th className="p-3 font-bold">Parameter Pembeda</th>
                      <th className="p-3 font-bold text-[#4E6C54]">Rangka Aksial (Poros Tengah)</th>
                      <th className="p-3 font-bold text-[#3B5F7D]">Rangka Apendikular (Anggota Gerak)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Peran Utama</td>
                      <td className="p-3">Membentuk sumbu poros vertikal dan memagari organ dalam lunak.</td>
                      <td className="p-3">Menghasilkan lokomosi (berjalan, berlari) dan memegang alat/benda.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Komponen Penyusun</td>
                      <td className="p-3">
                        • Tengkorak (22 tulang)<br />
                        • Tulang Belakang (33 ruas)<br />
                        • Tulang Dada & 12 Pasang Rusuk (25 tulang)<br />
                        • Tulang Pendengaran & Hioid (7 tulang)
                      </td>
                      <td className="p-3">
                        • Gelang Bahu (Klavikula & Skapula - 4 tulang)<br />
                        • Ekstremitas Atas / Lengan (60 tulang)<br />
                        • Gelang Panggul (Pelvis - 2 tulang)<br />
                        • Ekstremitas Bawah / Kaki (60 tulang)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Jumlah Tulang Dewasa</td>
                      <td className="p-3 font-bold text-[#4E6C54]">± 80 Tulang</td>
                      <td className="p-3 font-bold text-[#3B5F7D]">± 126 Tulang</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Callout Menuju Halaman Khusus Soal Modul 2 */}
            <div className="bg-gradient-to-r from-white to-[#EBF2EC]/70 rounded-xl border border-[#6B8E73]/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#4E6C54] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#4E6C54] uppercase tracking-wider block">
                    Materi Selesai • Uji Pemahaman TP 2
                  </span>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">
                    Sudah Menguasai Pembagian Aksial & Apendikular?
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Latih pengelompokan 80 tulang aksial dan 126 tulang apendikular di Halaman Soal.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveQuizModule('modul2');
                  setActiveTab('evaluasi');
                }}
                className="px-4 py-2.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
              >
                <span>Kerjakan Soal Modul 2</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            MODUL 3: PERSENDIAN & KINEMATIKA GERAK (TP 3)
           ======================================================== */}
        {activeTab === 'modul3' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                  Modul 3 • Capaian Pembelajaran TP 3
                </span>
                <h2 className="text-2xl font-bold text-[#1E2C3A] mt-0.5">
                  Klasifikasi Persendian & Kinematika Diartrosis
                </h2>
                <p className="text-xs text-slate-500 mt-1 max-w-3xl">
                  Mengklasifikasikan persendian berdasarkan mobilitas fisik (sinartrosis, amfiartrosis, diartrosis)
                  dan menguji arah vektor gerak pada lima macam sendi sinovial.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('model3d')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 text-rose-800 hover:bg-rose-600 hover:text-white transition-all text-xs font-bold border border-rose-200 shadow-xs"
              >
                <Box className="w-4 h-4 text-[#D96B5B]" />
                Lihat Titik Sendi di Model 3D (360°)
              </button>
            </div>

            {/* 3 Klasifikasi Mobilitas Sendi dengan Ilustrasi Anatomi Tulang & Sambungan */}
            <JointClassificationCards />

            {/* Interactive Diarthrosis Inspector */}
            <JointInspector />

            {/* Callout Menuju Halaman Khusus Soal Modul 3 */}
            <div className="bg-gradient-to-r from-white to-[#EBF2EC]/70 rounded-xl border border-[#6B8E73]/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#4E6C54] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#4E6C54] uppercase tracking-wider block">
                    Materi Selesai • Uji Pemahaman TP 3
                  </span>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">
                    Paham Perbedaan 6 Tipe Sendi Diartrosis?
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Uji pemahaman tentang sendi engsel, peluru, putar, pelana, geser, dan elipsoid di Halaman Soal.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveQuizModule('modul3');
                  setActiveTab('evaluasi');
                }}
                className="px-4 py-2.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
              >
                <span>Kerjakan Soal Modul 3</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            MODUL 4: JARINGAN OTOT & SIMULATOR KERJA SIKU (TP 4)
           ======================================================== */}
        {activeTab === 'modul4' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                Modul 4 • Capaian Pembelajaran TP 4
              </span>
              <h2 className="text-2xl font-bold text-[#1E2C3A] mt-0.5">
                Histologi Jaringan Otot & Simulator Gerak Antagonis Siku
              </h2>
              <p className="text-xs text-slate-500 mt-1 max-w-3xl">
                Membandingkan struktur tiga jenis jaringan otot (lurik, polos, jantung) dan membuktikan prinsip kerja
                otot antagonis melalui simulator fleksi-ekstensi siku real-time.
              </p>
            </div>

            {/* Interactive Biomechanical Simulator */}
            <ElbowSimulator />

            {/* Histology Muscle Comparison Table */}
            <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs overflow-hidden">
              <h3 className="text-base font-bold text-[#1E2C3A] mb-3">
                Tabel Komparasi Karakteristik 3 Jenis Jaringan Otot
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#EBF2EC] text-[#1E2C3A] border-b border-[#DFE3E6]">
                      <th className="p-3 font-bold">Ciri Pembeda</th>
                      {MUSCLE_TYPES.map(m => (
                        <th key={m.name} className="p-3 font-bold text-[#4E6C54]">
                          {m.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Bentuk Sel</td>
                      {MUSCLE_TYPES.map(m => (
                        <td key={m.name} className="p-3">{m.shape}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Jumlah & Letak Inti</td>
                      {MUSCLE_TYPES.map(m => (
                        <td key={m.name} className="p-3">{m.nucleus}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Kontrol Saraf</td>
                      {MUSCLE_TYPES.map(m => (
                        <td key={m.name} className="p-3 font-medium text-slate-900">{m.control}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Kecepatan & Daya Tahan</td>
                      {MUSCLE_TYPES.map(m => (
                        <td key={m.name} className="p-3">{m.speed}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Lokasi pada Tubuh</td>
                      {MUSCLE_TYPES.map(m => (
                        <td key={m.name} className="p-3 font-medium text-[#4E6C54]">{m.location}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Callout Menuju Halaman Khusus Soal Modul 4 */}
            <div className="bg-gradient-to-r from-white to-[#EBF2EC]/70 rounded-xl border border-[#6B8E73]/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#4E6C54] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#4E6C54] uppercase tracking-wider block">
                    Materi Selesai • Uji Pemahaman TP 4
                  </span>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">
                    Kuasai Mekanisme Kerja Otot Antagonis Siku?
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Evaluasi pemahaman tentang fleksi-ekstensi bisep & trisep dan perbedaan 3 jenis otot di Halaman Soal.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveQuizModule('modul4');
                  setActiveTab('evaluasi');
                }}
                className="px-4 py-2.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
              >
                <span>Kerjakan Soal Modul 4</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            MODUL 5: GANGGUAN SISTEM GERAK & PENCEGAHAN (TP 5)
           ======================================================== */}
        {activeTab === 'modul5' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                Modul 5 • Capaian Pembelajaran TP 5
              </span>
              <h2 className="text-2xl font-bold text-[#1E2C3A] mt-0.5">
                Gangguan pada Tulang & Kebiasaan Hidup Sehat
              </h2>
              <p className="text-xs text-slate-500 mt-1 max-w-3xl">
                Mempelajari berbagai gangguan pada tulang (kelainan bentuk tulang belakang serta kepadatan matriks) dan merumuskan kebiasaan ergonomis
                serta kecukupan nutrisi untuk menjaga kekuatan tulang seumur hidup.
              </p>
            </div>

            {/* Disorder Cases & Bone Density Inspector */}
            <DisorderStudy />

            {/* Upaya Pencegahan Gangguan Tulang & Otot */}
            <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
              <h3 className="text-base font-bold text-[#1E2C3A] mb-1 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6B8E73]" />
                Upaya Pencegahan Gangguan pada Tulang & Otot
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Terapkan lima kebiasaan sehat berikut dalam kehidupan sehari-hari untuk menjaga kelenturan sendi, kekuatan otot, serta kepadatan tulang.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] flex flex-col">
                  <div className="w-full aspect-[4/3] rounded-lg bg-white border border-[#DFE3E6] overflow-hidden mb-3 flex items-center justify-center p-1.5">
                    <img
                      src={ergonomicSittingImg}
                      alt="Posisi duduk ergonomis 90-90-90 di meja belajar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <strong className="text-slate-900 block mb-1 text-sm">1. Posisi Duduk Belajar (90-90-90)</strong>
                  <p className="text-slate-600 leading-relaxed">
                    Punggung tegak menempel pada sandaran kursi, sudut siku 90 derajat di atas meja, dan telapak kaki menapak rata di lantai membentuk sudut lutut 90 derajat.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] flex flex-col">
                  <div className="w-full aspect-[4/3] rounded-lg bg-white border border-[#DFE3E6] overflow-hidden mb-3 flex items-center justify-center p-1.5">
                    <img
                      src={ergonomicBackpackImg}
                      alt="Cara memakai ransel sekolah seimbang pada kedua bahu"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <strong className="text-slate-900 block mb-1 text-sm">2. Berat Ransel Sekolah Seimbang</strong>
                  <p className="text-slate-600 leading-relaxed">
                    Gunakan kedua tali ransel di kedua bahu. Berat beban ransel ideal tidak boleh melebihi 10-15% dari total berat badan siswa guna mencegah deviasi skoliosis.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] flex flex-col">
                  <div className="w-full aspect-[4/3] rounded-lg bg-white border border-[#DFE3E6] overflow-hidden mb-3 flex items-center justify-center p-1.5">
                    <img
                      src={sunlightExerciseImg}
                      alt="Aktivitas fisik lompat tali di bawah sinar matahari pagi"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <strong className="text-slate-900 block mb-1 text-sm">3. Paparan Surya & Aktivitas Fisik</strong>
                  <p className="text-slate-600 leading-relaxed">
                    Luangkan 15-20 menit berjemur pagi hari dan lakukan aktivitas fisik tumpuan beban (lompat tali, basket, lari) minimal 3 kali seminggu untuk memicu osteoblas.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] flex flex-col">
                  <div className="w-full aspect-[4/3] rounded-lg bg-white border border-[#DFE3E6] overflow-hidden mb-3 flex items-center justify-center p-1.5">
                    <img
                      src={healthyBoneFoodImg}
                      alt="Makanan bergizi kaya kalsium, protein, dan vitamin D untuk kekuatan tulang"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <strong className="text-slate-900 block mb-1 text-sm">4. Makan Makanan Bergizi</strong>
                  <p className="text-slate-600 leading-relaxed">
                    Konsumsi makanan kaya kalsium, fosfor, vitamin D, dan protein (susu, ikan salmon, telur, brokoli, bayam, serta kacang-kacangan) untuk membentuk matriks tulang padat dan otot kuat.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] flex flex-col">
                  <div className="w-full aspect-[4/3] rounded-lg bg-white border border-[#DFE3E6] overflow-hidden mb-3 flex items-center justify-center p-1.5">
                    <img
                      src={goodSleepPostureImg}
                      alt="Tidur cukup dan istirahat dengan posisi tulang belakang yang netral"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <strong className="text-slate-900 block mb-1 text-sm">5. Tidur & Cukup Istirahat</strong>
                  <p className="text-slate-600 leading-relaxed">
                    Tidur nyenyak 8–9 jam setiap malam dengan posisi kasur dan bantal yang menjaga kelurusan tulang belakang memberi kesempatan optimal untuk regenerasi sel tulang dan pemulihan otot.
                  </p>
                </div>
              </div>
            </div>

            {/* Callout Menuju Halaman Khusus Soal Modul 5 */}
            <div className="bg-gradient-to-r from-white to-[#EBF2EC]/70 rounded-xl border border-[#6B8E73]/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#4E6C54] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#4E6C54] uppercase tracking-wider block">
                    Materi Selesai • Uji Pemahaman TP 5
                  </span>
                  <h4 className="text-sm font-bold text-[#1E2C3A]">
                    Selesai Mempelajari Gangguan Gerak & Kebiasaan Ergonomis?
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Uji diagnosis kasus osteoporosis, fraktura, skoliosis, dan nutrisi tulang di Halaman Soal.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveQuizModule('modul5');
                  setActiveTab('evaluasi');
                }}
                className="px-4 py-2.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
              >
                <span>Kerjakan Soal Modul 5</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            HALAMAN KHUSUS: SOAL & EVALUASI FORMATIF (TERPISAH)
           ======================================================== */}
        {activeTab === 'evaluasi' && (
          <QuizHub
            activeModule={activeQuizModule}
            onSelectModule={setActiveQuizModule}
            onNavigateToMaterial={(mod) => setActiveTab(mod)}
            onOpenFinalExam={() => setIsFinalExamOpen(true)}
          />
        )}

        {/* ========================================================
            DASHBOARD KHUSUS AKUN GURU
           ======================================================== */}
        {activeTab === 'dashboard_guru' && <TeacherDashboard />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#DFE3E6] py-5 mt-10 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B8E73]" />
            <span className="font-semibold text-slate-700">E-bones Sains Edukasi</span>
            <span>• Kurikulum Merdeka Fase D (Kelas VIII)</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Sistem Rangka & Persendian</span>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsFinalExamOpen(true)}
              className="text-[#4E6C54] hover:underline font-bold"
            >
              Uji Kompetensi Mandiri
            </button>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <CPTPModal isOpen={isCPTPOpen} onClose={() => setIsCPTPOpen(false)} />
      <GlossaryModal isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
      <FinalExamModal isOpen={isFinalExamOpen} onClose={() => setIsFinalExamOpen(false)} />
      <AccountModal />
      <OfflineIndicator />
    </div>
  );
}
