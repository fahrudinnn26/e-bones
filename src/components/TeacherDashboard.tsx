import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth, BLUEPRINT_LIMITS } from '../context/AuthContext';
import {
  MODULE_1_QUIZZES,
  MODULE_2_QUIZZES,
  MODULE_3_QUIZZES,
  MODULE_4_QUIZZES,
  MODULE_5_QUIZZES,
  FINAL_EXAM_QUESTIONS,
} from '../data/labData';
import {
  ClassroomData,
  ClassSubmissionRecord,
  QuizProgressModuleKey,
  QuizQuestion,
  StudentScoreRecord,
  TeacherApprovalRecord,
} from '../types';
import {
  GraduationCap,
  PlusCircle,
  Copy,
  Check,
  Users,
  Trash2,
  Download,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  Table2,
  Search,
  ArrowUpDown,
  FileSpreadsheet,
  ClipboardCopy,
  ShieldCheck,
  KeyRound,
} from 'lucide-react';

const ANSWER_KEY_MODULES: { key: QuizProgressModuleKey; label: string; questions: QuizQuestion[] }[] = [
  { key: 'modul1', label: 'TP 1: Komponen & Fungsi', questions: MODULE_1_QUIZZES },
  { key: 'modul2', label: 'TP 2: Aksial & Apendikular', questions: MODULE_2_QUIZZES },
  { key: 'modul3', label: 'TP 3: Ragam Persendian', questions: MODULE_3_QUIZZES },
  { key: 'modul4', label: 'TP 4: Otot & Kerja Siku', questions: MODULE_4_QUIZZES },
  { key: 'modul5', label: 'TP 5: Gangguan & Upaya', questions: MODULE_5_QUIZZES },
  { key: 'ujian_akhir', label: 'Ujian Akhir Terpadu', questions: FINAL_EXAM_QUESTIONS },
];

const SCORE_MODULES: { key: QuizProgressModuleKey; shortLabel: string; colLetter: string }[] = [
  { key: 'modul1', shortLabel: 'TP 1', colLetter: 'D' },
  { key: 'modul2', shortLabel: 'TP 2', colLetter: 'E' },
  { key: 'modul3', shortLabel: 'TP 3', colLetter: 'F' },
  { key: 'modul4', shortLabel: 'TP 4', colLetter: 'G' },
  { key: 'modul5', shortLabel: 'TP 5', colLetter: 'H' },
  { key: 'ujian_akhir', shortLabel: 'Ujian', colLetter: 'I' },
];

type SortColumn =
  | 'name'
  | 'className'
  | 'school'
  | 'modul1'
  | 'modul2'
  | 'modul3'
  | 'modul4'
  | 'modul5'
  | 'ujian_akhir'
  | 'completedCount'
  | 'average';

interface SpreadsheetStudentRow {
  studentId: string;
  studentName: string;
  studentClassName: string;
  schoolName: string;
  joinedClassId: string;
  scores: Partial<Record<QuizProgressModuleKey, number>>;
  completedMap: Partial<Record<QuizProgressModuleKey, boolean>>;
  completedCount: number;
  attemptedCount: number;
  average: number;
  status: 'Tuntas' | 'Bimbingan';
}

function generateRandomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `EBONES-${suffix}`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export const TeacherDashboard: React.FC = () => {
  const {
    profile,
    isAdminUser,
    hasGlobalTeacherAccess,
    createClassroom,
    fetchTeacherClasses,
    deleteClassroom,
    fetchClassSubmissions,
    fetchAllStudentScores,
    fetchApprovedTeachers,
    approveTeacherByUid,
    revokeTeacherByUid,
  } = useAuth();

  const [subTab, setSubTab] = useState<'spreadsheet' | 'kelas' | 'kunci'>('spreadsheet');
  const [dataSource, setDataSource] = useState<'all' | 'class'>(() =>
    hasGlobalTeacherAccess ? 'all' : 'class'
  );

  const [classes, setClasses] = useState<ClassroomData[]>([]);
  const [selectedClassCode, setSelectedClassCode] = useState<string>('');
  const [classSubmissions, setClassSubmissions] = useState<ClassSubmissionRecord[]>([]);
  const [globalScores, setGlobalScores] = useState<StudentScoreRecord[]>([]);
  const [loadingClasses, setLoadingClasses] = useState<boolean>(true);
  const [loadingSheet, setLoadingSheet] = useState<boolean>(false);

  // Spreadsheet controls
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [classFilter, setClassFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'Tuntas' | 'Bimbingan'>('ALL');
  const [sortBy, setSortBy] = useState<SortColumn>('name');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [selectedColLabel, setSelectedColLabel] = useState<string>('A1');
  const [copiedSheet, setCopiedSheet] = useState<boolean>(false);

  // Classroom management state
  const [newClassName, setNewClassName] = useState<string>('');
  const [newClassCode, setNewClassCode] = useState<string>(() => generateRandomCode());
  const [newSchoolName, setNewSchoolName] = useState<string>(profile?.schoolName || '');
  const [creating, setCreating] = useState<boolean>(false);
  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Admin approved teachers state
  const [approvedTeachers, setApprovedTeachers] = useState<TeacherApprovalRecord[]>([]);
  const [approveUidInput, setApproveUidInput] = useState<string>('');
  const [approveNameInput, setApproveNameInput] = useState<string>('');
  const [approveSchoolInput, setApproveSchoolInput] = useState<string>('');
  const [approvingTeacher, setApprovingTeacher] = useState<boolean>(false);

  // Answer keys state
  const [selectedKeyMod, setSelectedKeyMod] = useState<QuizProgressModuleKey>('modul1');

  useEffect(() => {
    if (hasGlobalTeacherAccess) {
      setDataSource('all');
    }
  }, [hasGlobalTeacherAccess]);

  const loadClasses = useCallback(async () => {
    setLoadingClasses(true);
    try {
      const list = await fetchTeacherClasses();
      setClasses(list);
      if (list.length > 0 && !list.some(c => c.classCode === selectedClassCode)) {
        setSelectedClassCode(list[0].classCode);
      } else if (list.length === 0) {
        setSelectedClassCode('');
        setClassSubmissions([]);
      }
    } finally {
      setLoadingClasses(false);
    }
  }, [fetchTeacherClasses, selectedClassCode]);

  const loadSpreadsheetData = useCallback(async () => {
    setLoadingSheet(true);
    try {
      if (dataSource === 'all' && hasGlobalTeacherAccess) {
        const rows = await fetchAllStudentScores();
        setGlobalScores(rows);
      } else if (dataSource === 'class' && selectedClassCode) {
        const rows = await fetchClassSubmissions(selectedClassCode);
        setClassSubmissions(rows);
      } else {
        setClassSubmissions([]);
      }
    } finally {
      setLoadingSheet(false);
    }
  }, [dataSource, hasGlobalTeacherAccess, selectedClassCode, fetchAllStudentScores, fetchClassSubmissions]);

  const loadTeachersList = useCallback(async () => {
    if (!isAdminUser) return;
    const list = await fetchApprovedTeachers();
    setApprovedTeachers(list);
  }, [isAdminUser, fetchApprovedTeachers]);

  useEffect(() => {
    if (profile?.accountCategory === 'guru') {
      loadClasses();
      if (isAdminUser) {
        loadTeachersList();
      }
    }
  }, [profile?.accountCategory, isAdminUser]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (profile?.accountCategory === 'guru') {
      loadSpreadsheetData();
    }
  }, [profile?.accountCategory, dataSource, selectedClassCode, loadSpreadsheetData]);

  // Build normalized spreadsheet rows
  const allRows: SpreadsheetStudentRow[] = useMemo(() => {
    const sourceRecords: Array<{
      studentId: string;
      studentName: string;
      studentClassName?: string;
      schoolName?: string;
      joinedClassId?: string;
      moduleKey: QuizProgressModuleKey;
      score: number;
      completed: boolean;
    }> =
      dataSource === 'all'
        ? globalScores
        : classSubmissions.map(sub => ({
            studentId: sub.studentId,
            studentName: sub.studentName,
            studentClassName: sub.studentClassName,
            schoolName: classes.find(c => c.classCode === sub.classId)?.schoolName || '',
            joinedClassId: sub.classId,
            moduleKey: sub.moduleKey,
            score: sub.score,
            completed: sub.completed,
          }));

    const byStudent: Record<string, SpreadsheetStudentRow> = {};

    sourceRecords.forEach(rec => {
      if (!byStudent[rec.studentId]) {
        byStudent[rec.studentId] = {
          studentId: rec.studentId,
          studentName: rec.studentName || 'Siswa',
          studentClassName: rec.studentClassName || '-',
          schoolName: rec.schoolName || '-',
          joinedClassId: rec.joinedClassId || '-',
          scores: {},
          completedMap: {},
          completedCount: 0,
          attemptedCount: 0,
          average: 0,
          status: 'Bimbingan',
        };
      }
      const row = byStudent[rec.studentId];
      if (rec.studentName) row.studentName = rec.studentName;
      if (rec.studentClassName) row.studentClassName = rec.studentClassName;
      if (rec.schoolName) row.schoolName = rec.schoolName;
      if (rec.joinedClassId) row.joinedClassId = rec.joinedClassId;
      row.scores[rec.moduleKey] = rec.score;
      row.completedMap[rec.moduleKey] = rec.completed;
    });

    return Object.values(byStudent).map(row => {
      const scoreValues = SCORE_MODULES.map(m => row.scores[m.key]).filter(
        (v): v is number => typeof v === 'number'
      );
      const completedCount = SCORE_MODULES.filter(m => row.completedMap[m.key]).length;
      const avg =
        scoreValues.length > 0
          ? Math.round(scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length)
          : 0;
      return {
        ...row,
        attemptedCount: scoreValues.length,
        completedCount,
        average: avg,
        status: avg >= 75 ? 'Tuntas' : 'Bimbingan',
      };
    });
  }, [dataSource, globalScores, classSubmissions, classes]);

  const distinctClasses = useMemo(() => {
    const set = new Set<string>();
    allRows.forEach(r => {
      if (r.studentClassName && r.studentClassName !== '-') {
        set.add(r.studentClassName);
      }
    });
    return Array.from(set).sort();
  }, [allRows]);

  const filteredAndSortedRows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const filtered = allRows.filter(row => {
      if (classFilter !== 'ALL' && row.studentClassName !== classFilter) return false;
      if (statusFilter !== 'ALL' && row.status !== statusFilter) return false;
      if (q) {
        const hay = `${row.studentName} ${row.studentClassName} ${row.schoolName} ${row.joinedClassId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (sortBy) {
        case 'name':
          cmp = a.studentName.localeCompare(b.studentName);
          break;
        case 'className':
          cmp = a.studentClassName.localeCompare(b.studentClassName);
          break;
        case 'school':
          cmp = a.schoolName.localeCompare(b.schoolName);
          break;
        case 'completedCount':
          cmp = a.completedCount - b.completedCount;
          break;
        case 'average':
          cmp = a.average - b.average;
          break;
        default: {
          const valA = a.scores[sortBy] ?? -1;
          const valB = b.scores[sortBy] ?? -1;
          cmp = valA - valB;
          break;
        }
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [allRows, searchTerm, classFilter, statusFilter, sortBy, sortAsc]);

  // Column averages for Spreadsheet Summary Footer
  const columnSummary = useMemo(() => {
    const modAverages: Partial<Record<QuizProgressModuleKey, number | null>> = {};
    SCORE_MODULES.forEach(m => {
      const vals = filteredAndSortedRows
        .map(r => r.scores[m.key])
        .filter((v): v is number => typeof v === 'number');
      modAverages[m.key] =
        vals.length > 0 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
    });

    const avgAll =
      filteredAndSortedRows.length > 0
        ? Math.round(
            filteredAndSortedRows.reduce((acc, r) => acc + r.average, 0) /
              filteredAndSortedRows.length
          )
        : 0;
    const tuntasCount = filteredAndSortedRows.filter(r => r.status === 'Tuntas').length;

    return { modAverages, avgAll, tuntasCount };
  }, [filteredAndSortedRows]);

  const activeFormulaRow = useMemo(() => {
    return (
      filteredAndSortedRows.find(r => r.studentId === selectedRowId) ||
      filteredAndSortedRows[0] ||
      null
    );
  }, [filteredAndSortedRows, selectedRowId]);

  const handleSort = (col: SortColumn) => {
    if (sortBy === col) {
      setSortAsc(prev => !prev);
    } else {
      setSortBy(col);
      setSortAsc(col === 'name' || col === 'className' || col === 'school');
    }
  };

  // Spreadsheet exports: CSV (UTF-8 BOM), Excel (.xls), Clipboard TSV
  const exportCsv = () => {
    if (filteredAndSortedRows.length === 0) return;
    const headers = [
      'No',
      'Nama Siswa',
      'Kelas',
      'Sekolah',
      'TP 1 (Komponen)',
      'TP 2 (Rangka)',
      'TP 3 (Sendi)',
      'TP 4 (Otot)',
      'TP 5 (Gangguan)',
      'Ujian Akhir',
      'Modul Selesai',
      'Rata-Rata',
      'Status KKTP (75)',
    ];
    const lines = filteredAndSortedRows.map((row, idx) => {
      const scores = SCORE_MODULES.map(m => {
        const v = row.scores[m.key];
        return typeof v === 'number' ? String(v) : '-';
      });
      return [
        String(idx + 1),
        `"${row.studentName.replace(/"/g, '""')}"`,
        `"${row.studentClassName.replace(/"/g, '""')}"`,
        `"${row.schoolName.replace(/"/g, '""')}"`,
        ...scores,
        `${row.completedCount}/6`,
        String(row.average),
        `"${row.status}"`,
      ].join(',');
    });
    const csv = '\uFEFF' + [headers.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `spreadsheet-nilai-ebones-${dataSource === 'all' ? 'seluruh-siswa' : selectedClassCode}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportExcelXls = () => {
    if (filteredAndSortedRows.length === 0) return;
    const headerRow = `
      <tr style="background:#1E2C3A;color:#FFFFFF;font-weight:bold;">
        <th>No</th>
        <th>Nama Siswa</th>
        <th>Kelas</th>
        <th>Sekolah</th>
        <th>TP 1</th>
        <th>TP 2</th>
        <th>TP 3</th>
        <th>TP 4</th>
        <th>TP 5</th>
        <th>Ujian Akhir</th>
        <th>Modul Tuntas</th>
        <th>Rata-Rata</th>
        <th>Status KKTP</th>
      </tr>`;

    const bodyRows = filteredAndSortedRows
      .map((row, idx) => {
        const scoreCells = SCORE_MODULES.map(m => {
          const val = row.scores[m.key];
          return `<td style="text-align:center;">${typeof val === 'number' ? val : '-'}</td>`;
        }).join('');
        return `
        <tr>
          <td style="text-align:center;">${idx + 1}</td>
          <td>${escapeHtml(row.studentName)}</td>
          <td>${escapeHtml(row.studentClassName)}</td>
          <td>${escapeHtml(row.schoolName)}</td>
          ${scoreCells}
          <td style="text-align:center;">${row.completedCount}/6</td>
          <td style="text-align:center;font-weight:bold;">${row.average}</td>
          <td style="text-align:center;">${escapeHtml(row.status)}</td>
        </tr>`;
      })
      .join('');

    const htmlTable = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8" /></head>
      <body>
        <table border="1" cellspacing="0" cellpadding="5">
          ${headerRow}
          ${bodyRows}
        </table>
      </body>
      </html>`;

    const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-nilai-ebones-${dataSource === 'all' ? 'seluruh-siswa' : selectedClassCode}.xls`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const copySpreadsheetToClipboard = async () => {
    if (filteredAndSortedRows.length === 0) return;
    const headers = [
      'No',
      'Nama Siswa',
      'Kelas',
      'Sekolah',
      'TP 1',
      'TP 2',
      'TP 3',
      'TP 4',
      'TP 5',
      'Ujian Akhir',
      'Selesai',
      'Rata-Rata',
      'Status',
    ];
    const rows = filteredAndSortedRows.map((row, idx) => {
      const scores = SCORE_MODULES.map(m => {
        const v = row.scores[m.key];
        return typeof v === 'number' ? String(v) : '-';
      });
      return [
        String(idx + 1),
        row.studentName,
        row.studentClassName,
        row.schoolName,
        ...scores,
        `${row.completedCount}/6`,
        String(row.average),
        row.status,
      ].join('\t');
    });
    const tsv = [headers.join('\t'), ...rows].join('\n');
    try {
      await navigator.clipboard.writeText(tsv);
      setCopiedSheet(true);
      setTimeout(() => setCopiedSheet(false), 2000);
    } catch {
      // ignore if restricted
    }
  };

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormMsg(null);
    setCreating(true);
    try {
      const created = await createClassroom({
        classCode: newClassCode,
        className: newClassName,
        schoolName: newSchoolName,
      });
      setFormMsg({
        type: 'success',
        text: `Kelas "${created.className}" (${created.classCode}) berhasil dibuat!`,
      });
      setNewClassName('');
      setNewClassCode(generateRandomCode());
      await loadClasses();
      setSelectedClassCode(created.classCode);
    } catch (err) {
      setFormMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal membuat kelas.',
      });
    } finally {
      setCreating(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleDeleteClass = async (code: string) => {
    await deleteClassroom(code);
    await loadClasses();
  };

  const handleApproveTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    setApprovingTeacher(true);
    try {
      await approveTeacherByUid({
        teacherId: approveUidInput,
        teacherName: approveNameInput,
        schoolName: approveSchoolInput,
      });
      setApproveUidInput('');
      setApproveNameInput('');
      setApproveSchoolInput('');
      await loadTeachersList();
    } finally {
      setApprovingTeacher(false);
    }
  };

  if (profile?.accountCategory !== 'guru') {
    return (
      <div className="bg-white rounded-2xl border border-[#DFE3E6] p-8 text-center space-y-3">
        <GraduationCap className="w-10 h-10 text-slate-400 mx-auto" />
        <h3 className="text-base font-bold text-[#1E2C3A]">Dashboard Khusus Akun Guru</h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Masuk atau ubah kategori akun Anda menjadi <strong>Guru</strong> untuk mengelola kelas dan memantau tabel spreadsheet nilai siswa.
        </p>
      </div>
    );
  }

  const activeAnswerKey =
    ANSWER_KEY_MODULES.find(m => m.key === selectedKeyMod) || ANSWER_KEY_MODULES[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner Header */}
      <div className="bg-white rounded-2xl border border-[#DFE3E6] p-6 shadow-xs flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[#1E2C3A] text-amber-300 flex items-center justify-center shadow-xs">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
              Dashboard Pendidik • E-bones
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E2C3A]">
              Ruang Kerja Guru: {profile.displayName}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Pantau tabel spreadsheet nilai seluruh siswa yang mengerjakan soal, kelola kode kelas, dan buka pedoman kunci jawaban.
            </p>
          </div>
        </div>

        {/* Sub-tab switcher */}
        <div className="flex items-center gap-1.5 bg-[#F9F9F7] p-1 rounded-xl border border-[#DFE3E6] flex-wrap">
          <button
            type="button"
            onClick={() => setSubTab('spreadsheet')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              subTab === 'spreadsheet'
                ? 'bg-[#1E2C3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Table2 className="w-3.5 h-3.5 text-emerald-400" />
            Tabel Spreadsheet Nilai
          </button>
          <button
            type="button"
            onClick={() => setSubTab('kelas')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              subTab === 'kelas'
                ? 'bg-[#4E6C54] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Kelola Kelas ({classes.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('kunci')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              subTab === 'kunci'
                ? 'bg-[#4E6C54] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Kunci Jawaban
          </button>
        </div>
      </div>

      {/* ============================================================
          TAB 1: TABEL SPREADSHEET REKAP NILAI SELURUH SISWA
         ============================================================ */}
      {subTab === 'spreadsheet' && (
        <div className="bg-white rounded-2xl border border-[#DFE3E6] shadow-xs overflow-hidden">
          {/* Spreadsheet Top Control Bar */}
          <div className="p-4 sm:p-5 border-b border-[#DFE3E6] bg-[#F9F9F7] space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF2EC] border border-[#6B8E73]/40 text-[#4E6C54] flex items-center justify-center">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1E2C3A]">
                    Spreadsheet Rekap Nilai Siswa (TP 1 – TP 5 & Ujian Akhir)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Klik baris atau kolom untuk mengurutkan dan memeriksa rumus rata-rata; ekspor langsung ke Excel, CSV, atau tempel ke Google Sheets.
                  </p>
                </div>
              </div>

              {/* Source Mode Selector */}
              <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#DFE3E6]">
                <button
                  type="button"
                  onClick={() => setDataSource('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    dataSource === 'all'
                      ? 'bg-[#4E6C54] text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Seluruh Siswa E-bones
                </button>
                <button
                  type="button"
                  onClick={() => setDataSource('class')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    dataSource === 'class'
                      ? 'bg-[#1E2C3A] text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Filter Per Kelas Saya
                </button>
              </div>
            </div>

            {/* Secondary Notice if Non-Admin Teacher lacks Global Approval */}
            {dataSource === 'all' && !hasGlobalTeacherAccess && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-center justify-between flex-wrap gap-3">
                <div className="space-y-0.5">
                  <strong className="block">
                    Akses Rekap Lintas Sekolah Belum Diaktifkan Admin
                  </strong>
                  <span>
                    Untuk melihat nilai seluruh siswa lintas kelas, minta Admin Utama memberikan izin pada UID Guru Anda:{' '}
                    <code className="px-1.5 py-0.5 bg-white rounded border border-amber-300 font-mono text-[11px]">
                      {profile.uid}
                    </code>
                    , atau gunakan tab <strong>Filter Per Kelas Saya</strong> dengan Kode Kelas Anda.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDataSource('class')}
                  className="px-3 py-1.5 rounded-lg bg-[#1E2C3A] text-white font-bold shrink-0"
                >
                  Buka Per Kelas Saya
                </button>
              </div>
            )}

            {/* Class Picker when in 'class' mode */}
            {dataSource === 'class' && (
              <div className="flex items-center gap-2 flex-wrap bg-white p-2.5 rounded-xl border border-[#DFE3E6]">
                <span className="text-xs font-bold text-slate-600 px-1">Pilih Kelas:</span>
                {classes.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => setSubTab('kelas')}
                    className="text-xs font-bold text-[#4E6C54] hover:underline"
                  >
                    + Buat Kelas Pertama Terlebih Dahulu
                  </button>
                ) : (
                  classes.map(cls => (
                    <button
                      key={cls.classCode}
                      type="button"
                      onClick={() => setSelectedClassCode(cls.classCode)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                        selectedClassCode === cls.classCode
                          ? 'bg-[#1E2C3A] text-white border-[#1E2C3A]'
                          : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-slate-100'
                      }`}
                    >
                      {cls.className} ({cls.classCode})
                    </button>
                  ))
                )}
              </div>
            )}

            {/* Search, Filter & Export Toolbar */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2 flex-wrap flex-1 min-w-[240px]">
                <div className="relative flex-1 min-w-[180px] max-w-xs">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder="Cari nama siswa, kelas, sekolah..."
                    className="w-full text-xs pl-8 pr-3 py-2 rounded-lg border border-[#DFE3E6] bg-white focus:outline-none focus:border-[#6B8E73]"
                  />
                </div>

                <select
                  value={classFilter}
                  onChange={e => setClassFilter(e.target.value)}
                  className="text-xs px-2.5 py-2 rounded-lg border border-[#DFE3E6] bg-white font-semibold text-slate-700"
                  aria-label="Filter berdasarkan kelas"
                >
                  <option value="ALL">Semua Kelas</option>
                  {distinctClasses.map(c => (
                    <option key={c} value={c}>
                      Kelas {c}
                    </option>
                  ))}
                </select>

                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value as 'ALL' | 'Tuntas' | 'Bimbingan')}
                  className="text-xs px-2.5 py-2 rounded-lg border border-[#DFE3E6] bg-white font-semibold text-slate-700"
                  aria-label="Filter berdasarkan status ketuntasan"
                >
                  <option value="ALL">Semua Status</option>
                  <option value="Tuntas">Tuntas (≥ 75)</option>
                  <option value="Bimbingan">Perlu Bimbingan (&lt; 75)</option>
                </select>
              </div>

              {/* Spreadsheet Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={loadSpreadsheetData}
                  className="px-3 py-2 rounded-lg border border-[#DFE3E6] bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingSheet ? 'animate-spin' : ''}`} />
                  Segarkan
                </button>
                <button
                  type="button"
                  disabled={filteredAndSortedRows.length === 0}
                  onClick={copySpreadsheetToClipboard}
                  className="px-3 py-2 rounded-lg border border-[#DFE3E6] bg-white hover:bg-slate-100 text-xs font-bold text-[#1E2C3A] flex items-center gap-1.5 disabled:opacity-40"
                  title="Salin data sel agar bisa langsung ditempel (Ctrl+V) ke Google Sheets atau Excel"
                >
                  {copiedSheet ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="w-3.5 h-3.5 text-[#3B5F7D]" />
                      <span>Salin ke Google Sheets</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  disabled={filteredAndSortedRows.length === 0}
                  onClick={exportExcelXls}
                  className="px-3 py-2 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-40 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Excel (.xls)</span>
                </button>
                <button
                  type="button"
                  disabled={filteredAndSortedRows.length === 0}
                  onClick={exportCsv}
                  className="px-3 py-2 rounded-lg bg-[#1E2C3A] hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-40 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Spreadsheet Formula Bar (fx) */}
          <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-3 text-xs font-mono">
            <span className="px-2 py-0.5 rounded bg-white border border-slate-300 font-bold text-[#1E2C3A] min-w-[44px] text-center">
              {selectedColLabel}
            </span>
            <span className="font-serif italic font-bold text-slate-400">fx</span>
            <div className="flex-1 text-slate-700 truncate font-sans">
              {activeFormulaRow ? (
                <span>
                  <strong>{activeFormulaRow.studentName}</strong> ({activeFormulaRow.studentClassName}) •{' '}
                  <span className="font-mono text-[#4E6C54]">
                    =AVERAGE(
                    {SCORE_MODULES.map(m => activeFormulaRow.scores[m.key] ?? '-')
                      .filter(v => v !== '-')
                      .join(', ') || '0'}
                    ) = {activeFormulaRow.average}
                  </span>{' '}
                  • Modul tuntas: {activeFormulaRow.completedCount}/6
                </span>
              ) : (
                <span className="text-slate-400">
                  Pilih sel pada tabel spreadsheet untuk meninjau rincian rumus nilai siswa...
                </span>
              )}
            </div>
            <span className="text-[11px] font-sans font-semibold text-slate-500 hidden sm:inline">
              {filteredAndSortedRows.length} Siswa
            </span>
          </div>

          {/* Authentic Spreadsheet Table */}
          {loadingSheet ? (
            <div className="py-16 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin text-[#4E6C54]" />
              Memuat tabel spreadsheet nilai siswa...
            </div>
          ) : filteredAndSortedRows.length === 0 ? (
            <div className="p-12 text-center text-xs text-slate-500 space-y-2">
              <Table2 className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-700 text-sm">
                Belum ada data nilai siswa yang cocok
              </p>
              <p className="max-w-md mx-auto leading-relaxed">
                Siswa yang masuk menggunakan kategori <strong>Akun Siswa</strong> dan mengerjakan kuis TP 1–TP 5 atau Ujian Akhir akan otomatis tercatat di tabel spreadsheet ini.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                {/* Spreadsheet Column Letter Row (A - L) */}
                <thead>
                  <tr className="bg-slate-200/80 text-[10px] font-mono font-bold text-slate-600 border-b border-slate-300">
                    <th className="w-10 py-1 px-2 border-r border-slate-300 text-center bg-slate-200">#</th>
                    <th className="py-1 px-3 border-r border-slate-300 text-center">A</th>
                    <th className="py-1 px-2 border-r border-slate-300 text-center">B</th>
                    <th className="py-1 px-2 border-r border-slate-300 text-center">C</th>
                    {SCORE_MODULES.map(m => (
                      <th key={m.key} className="py-1 px-2 border-r border-slate-300 text-center">
                        {m.colLetter}
                      </th>
                    ))}
                    <th className="py-1 px-2 border-r border-slate-300 text-center">J</th>
                    <th className="py-1 px-2 border-r border-slate-300 text-center">K</th>
                    <th className="py-1 px-3 text-center">L</th>
                  </tr>

                  {/* Actual Sortable Table Headers */}
                  <tr className="bg-[#F9F9F7] text-[#1E2C3A] border-b-2 border-slate-300">
                    <th className="py-2.5 px-2 border-r border-slate-300 text-center font-mono text-[11px] bg-slate-100">
                      1
                    </th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left min-w-[170px]">
                      <button
                        type="button"
                        onClick={() => handleSort('name')}
                        className="flex items-center gap-1 font-bold hover:text-[#4E6C54]"
                      >
                        <span>Nama Siswa</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </button>
                    </th>
                    <th className="py-2.5 px-2.5 border-r border-slate-300 text-left min-w-[75px]">
                      <button
                        type="button"
                        onClick={() => handleSort('className')}
                        className="flex items-center gap-1 font-bold hover:text-[#4E6C54]"
                      >
                        <span>Kelas</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </button>
                    </th>
                    <th className="py-2.5 px-2.5 border-r border-slate-300 text-left min-w-[120px]">
                      <button
                        type="button"
                        onClick={() => handleSort('school')}
                        className="flex items-center gap-1 font-bold hover:text-[#4E6C54]"
                      >
                        <span>Sekolah</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </button>
                    </th>
                    {SCORE_MODULES.map(m => (
                      <th key={m.key} className="py-2.5 px-2 border-r border-slate-300 text-center min-w-[60px]">
                        <button
                          type="button"
                          onClick={() => handleSort(m.key)}
                          className="inline-flex items-center gap-1 font-bold hover:text-[#4E6C54]"
                        >
                          <span>{m.shortLabel}</span>
                          <ArrowUpDown className="w-2.5 h-2.5 text-slate-400" />
                        </button>
                      </th>
                    ))}
                    <th className="py-2.5 px-2 border-r border-slate-300 text-center min-w-[68px]">
                      <button
                        type="button"
                        onClick={() => handleSort('completedCount')}
                        className="inline-flex items-center gap-1 font-bold hover:text-[#4E6C54]"
                      >
                        <span>Tuntas</span>
                        <ArrowUpDown className="w-2.5 h-2.5 text-slate-400" />
                      </button>
                    </th>
                    <th className="py-2.5 px-2 border-r border-slate-300 text-center min-w-[72px] bg-emerald-50/70">
                      <button
                        type="button"
                        onClick={() => handleSort('average')}
                        className="inline-flex items-center gap-1 font-bold text-[#4E6C54]"
                      >
                        <span>Rata²</span>
                        <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="py-2.5 px-3 text-center min-w-[100px]">Status KKTP</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAndSortedRows.map((row, idx) => {
                    const sheetRowNumber = idx + 2;
                    const isSelectedRow = activeFormulaRow?.studentId === row.studentId;
                    return (
                      <tr
                        key={row.studentId}
                        onClick={() => setSelectedRowId(row.studentId)}
                        className={`border-b border-slate-200 transition-colors cursor-pointer ${
                          isSelectedRow
                            ? 'bg-[#EBF2EC]/55'
                            : idx % 2 === 0
                            ? 'bg-white hover:bg-slate-50'
                            : 'bg-slate-50/50 hover:bg-slate-100/70'
                        }`}
                      >
                        <td className="py-2 px-2 border-r border-slate-300 text-center font-mono text-[11px] text-slate-500 bg-slate-100/80">
                          {sheetRowNumber}
                        </td>
                        <td
                          onClick={() => setSelectedColLabel(`A${sheetRowNumber}`)}
                          className="py-2 px-3 border-r border-slate-200 font-bold text-[#1E2C3A]"
                        >
                          {row.studentName}
                        </td>
                        <td
                          onClick={() => setSelectedColLabel(`B${sheetRowNumber}`)}
                          className="py-2 px-2.5 border-r border-slate-200 text-slate-700"
                        >
                          {row.studentClassName}
                        </td>
                        <td
                          onClick={() => setSelectedColLabel(`C${sheetRowNumber}`)}
                          className="py-2 px-2.5 border-r border-slate-200 text-slate-600 truncate max-w-[160px]"
                          title={row.schoolName}
                        >
                          {row.schoolName}
                        </td>
                        {SCORE_MODULES.map(m => {
                          const val = row.scores[m.key];
                          const hasVal = typeof val === 'number';
                          return (
                            <td
                              key={m.key}
                              onClick={() => setSelectedColLabel(`${m.colLetter}${sheetRowNumber}`)}
                              className={`py-2 px-2 border-r border-slate-200 text-center tabular-nums font-semibold ${
                                !hasVal
                                  ? 'text-slate-300'
                                  : val >= 75
                                  ? 'text-emerald-800 bg-emerald-50/40'
                                  : 'text-amber-800 bg-amber-50/40'
                              }`}
                            >
                              {hasVal ? val : '-'}
                            </td>
                          );
                        })}
                        <td
                          onClick={() => setSelectedColLabel(`J${sheetRowNumber}`)}
                          className="py-2 px-2 border-r border-slate-200 text-center tabular-nums font-semibold text-slate-700"
                        >
                          {row.completedCount}/6
                        </td>
                        <td
                          onClick={() => setSelectedColLabel(`K${sheetRowNumber}`)}
                          className="py-2 px-2 border-r border-slate-200 text-center tabular-nums font-extrabold text-[#1E2C3A] bg-emerald-50/60"
                        >
                          {row.average}
                        </td>
                        <td
                          onClick={() => setSelectedColLabel(`L${sheetRowNumber}`)}
                          className="py-2 px-3 text-center"
                        >
                          <span
                            className={`inline-block px-2 py-0.5 rounded font-bold text-[10px] ${
                              row.status === 'Tuntas'
                                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                : 'bg-amber-100 text-amber-900 border border-amber-300'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

                {/* Spreadsheet Summary / AVERAGE Footer Row */}
                <tfoot>
                  <tr className="bg-[#1E2C3A] text-white font-bold border-t-2 border-slate-400">
                    <td className="py-2.5 px-2 border-r border-slate-600 text-center font-mono text-[10px]">
                      ∑
                    </td>
                    <td colSpan={3} className="py-2.5 px-3 border-r border-slate-600">
                      RATA-RATA / RINGKASAN ({filteredAndSortedRows.length} Siswa)
                    </td>
                    {SCORE_MODULES.map(m => {
                      const colAvg = columnSummary.modAverages[m.key];
                      return (
                        <td
                          key={m.key}
                          className="py-2.5 px-2 border-r border-slate-600 text-center tabular-nums"
                        >
                          {typeof colAvg === 'number' ? colAvg : '-'}
                        </td>
                      );
                    })}
                    <td className="py-2.5 px-2 border-r border-slate-600 text-center text-[11px]">
                      {columnSummary.tuntasCount} Tuntas
                    </td>
                    <td className="py-2.5 px-2 border-r border-slate-600 text-center tabular-nums text-amber-300">
                      {columnSummary.avgAll}
                    </td>
                    <td className="py-2.5 px-3 text-center text-[11px]">
                      {filteredAndSortedRows.length > 0
                        ? `${Math.round(
                            (columnSummary.tuntasCount / filteredAndSortedRows.length) * 100
                          )}% Tuntas`
                        : '-'}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          TAB 2: KELOLA KELAS & KODE KELAS (+ AKSES GURU GLOBAL ADMIN)
         ============================================================ */}
      {subTab === 'kelas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <form
              onSubmit={handleCreateClass}
              className="bg-white rounded-xl border border-[#DFE3E6] p-5 space-y-3 shadow-xs"
            >
              <h3 className="text-sm font-bold text-[#1E2C3A] flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-[#4E6C54]" />
                Buat Kelas Baru
              </h3>

              {formMsg && (
                <div
                  className={`p-2.5 rounded-lg border text-[11px] flex items-start gap-2 ${
                    formMsg.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  {formMsg.type === 'success' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <span>{formMsg.text}</span>
                </div>
              )}

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  Nama Kelas
                </label>
                <input
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.CLASSROOM_NAME_MAX}
                  value={newClassName}
                  onChange={e => setNewClassName(e.target.value)}
                  placeholder="Contoh: IPA Kelas VIII-A"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] focus:bg-white focus:outline-none focus:border-[#6B8E73]"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  Kode Kelas (4–20 karakter huruf/angka)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.CLASS_CODE_MAX}
                    value={newClassCode}
                    onChange={e => setNewClassCode(e.target.value.toUpperCase())}
                    className="flex-1 text-xs px-3 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] focus:bg-white focus:outline-none focus:border-[#6B8E73] font-mono uppercase"
                  />
                  <button
                    type="button"
                    onClick={() => setNewClassCode(generateRandomCode())}
                    className="px-2.5 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] hover:bg-slate-100 text-[11px] font-bold text-slate-600"
                  >
                    Acak
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  Sekolah (Opsional)
                </label>
                <input
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.SCHOOL_NAME_MAX}
                  value={newSchoolName}
                  onChange={e => setNewSchoolName(e.target.value)}
                  placeholder="Contoh: SMPN 1 Nusantara"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] focus:bg-white focus:outline-none focus:border-[#6B8E73]"
                />
              </div>

              <button
                type="submit"
                disabled={creating}
                className="w-full py-2.5 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                {creating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Buat & Aktifkan Kelas</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Existing Classes */}
            <div className="bg-white rounded-xl border border-[#DFE3E6] p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#1E2C3A]">Daftar Kelas Anda</h3>
                <button
                  type="button"
                  onClick={loadClasses}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                  title="Segarkan daftar kelas"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {loadingClasses ? (
                <div className="py-6 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Memuat kelas...
                </div>
              ) : classes.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center bg-[#F9F9F7] rounded-lg border border-dashed border-[#DFE3E6]">
                  Belum ada kelas dibuat. Buat kelas di samping lalu bagikan kodenya kepada siswa.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {classes.map(cls => (
                    <div
                      key={cls.classCode}
                      className="p-3.5 rounded-xl border border-[#DFE3E6] bg-[#F9F9F7] flex items-start justify-between gap-2"
                    >
                      <div>
                        <span className="text-xs font-bold text-[#1E2C3A] block">
                          {cls.className}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[#4E6C54] block mt-0.5">
                          Kode: {cls.classCode}
                        </span>
                        {cls.schoolName && (
                          <span className="text-[10px] text-slate-500 block mt-0.5">
                            {cls.schoolName}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleCopyCode(cls.classCode)}
                          className="p-1.5 rounded-lg bg-white border border-[#DFE3E6] text-slate-600 hover:text-[#1E2C3A]"
                          title="Salin kode kelas"
                        >
                          {copiedCode === cls.classCode ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClass(cls.classCode)}
                          className="p-1.5 rounded-lg bg-white border border-[#DFE3E6] text-red-600 hover:bg-red-50"
                          title="Hapus kelas"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Admin-only Panel: Authorize Additional Teachers for Global Spreadsheet */}
            {isAdminUser && (
              <div className="bg-white rounded-xl border border-[#DFE3E6] p-5 space-y-3 shadow-xs">
                <h3 className="text-sm font-bold text-[#1E2C3A] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4E6C54]" />
                  Kelola Izin Akses Spreadsheet Global (Khusus Admin)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Berikan izin kepada rekan Guru lain (melalui UID akun mereka) agar dapat melihat rekap nilai seluruh siswa E-bones.
                </p>

                <form onSubmit={handleApproveTeacher} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="relative">
                    <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={approveUidInput}
                      onChange={e => setApproveUidInput(e.target.value)}
                      placeholder="UID Guru..."
                      className="w-full text-xs pl-8 pr-2.5 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7]"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={approveNameInput}
                    onChange={e => setApproveNameInput(e.target.value)}
                    placeholder="Nama Guru..."
                    className="w-full text-xs px-2.5 py-2 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7]"
                  />
                  <button
                    type="submit"
                    disabled={approvingTeacher}
                    className="px-3 py-2 rounded-lg bg-[#1E2C3A] hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    {approvingTeacher ? 'Menyimpan...' : '+ Beri Izin Guru'}
                  </button>
                </form>

                {approvedTeachers.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {approvedTeachers.map(t => (
                      <div
                        key={t.teacherId}
                        className="flex items-center justify-between text-xs bg-[#F9F9F7] px-3 py-2 rounded-lg border border-[#DFE3E6]"
                      >
                        <div>
                          <strong className="text-[#1E2C3A]">{t.teacherName}</strong>
                          <span className="text-[10px] font-mono text-slate-500 ml-2">
                            {t.teacherId}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await revokeTeacherByUid(t.teacherId);
                            await loadTeachersList();
                          }}
                          className="text-[11px] font-bold text-red-600 hover:underline"
                        >
                          Cabut Izin
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 3: PEDOMAN KUNCI JAWABAN & PEMBAHASAN GURU
         ============================================================ */}
      {subTab === 'kunci' && (
        <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs space-y-5">
          <div>
            <h3 className="text-base font-bold text-[#1E2C3A]">
              Pedoman Kunci Jawaban & Pembahasan Resmi Guru
            </h3>
            <p className="text-xs text-slate-500">
              Gunakan referensi jawaban benar dan landasan ilmiah berikut saat membahas soal bersama peserta didik.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ANSWER_KEY_MODULES.map(mod => (
              <button
                key={mod.key}
                type="button"
                onClick={() => setSelectedKeyMod(mod.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  selectedKeyMod === mod.key
                    ? 'bg-[#1E2C3A] text-white border-[#1E2C3A]'
                    : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-white'
                }`}
              >
                {mod.label} ({mod.questions.length})
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {activeAnswerKey.questions.map((q, idx) => {
              const correctOptions = q.options.filter(o => o.isCorrect);
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-bold text-[#4E6C54] bg-[#EBF2EC] px-2 py-0.5 rounded">
                      {q.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {q.type === 'multiple' ? 'Pilihan Ganda Kompleks' : 'Pilihan Ganda Tunggal'}
                    </span>
                  </div>
                  <p className="font-bold text-sm text-[#1E2C3A]">
                    {idx + 1}. {q.prompt}
                  </p>
                  <div className="bg-emerald-50/80 border border-emerald-200 rounded-lg p-3 space-y-1">
                    <span className="font-bold text-emerald-900 block">Kunci Jawaban Benar:</span>
                    <ul className="list-disc pl-4 text-emerald-950 space-y-0.5">
                      {correctOptions.map(opt => (
                        <li key={opt.id}>{opt.text}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">Pembahasan:</strong> {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
