import React from 'react';
import { Target, CheckCircle2, BookOpen, X } from 'lucide-react';

interface CPTPModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CPTPModal: React.FC<CPTPModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#1E2C3A]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-[#DFE3E6] max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl my-auto">
        <div className="p-5 border-b border-[#DFE3E6] flex items-center justify-between bg-[#F9F9F7] rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#4E6C54] flex items-center justify-center font-bold">
              <Target className="w-5 h-5 text-[#4E6C54]" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                Pedoman Kurikulum Merdeka • Fase D (SMP)
              </span>
              <h3 className="text-base font-bold text-[#1E2C3A]">
                Capaian & Tujuan Pembelajaran (CP & TP)
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs leading-relaxed text-slate-700">
          {/* Capaian Pembelajaran */}
          <div className="p-4 rounded-xl bg-[#EBF2EC]/50 border border-[#6B8E73]/30 space-y-2">
            <div className="flex items-center gap-2 text-[#4E6C54] font-bold text-sm">
              <BookOpen className="w-4 h-4" />
              Capaian Pembelajaran (CP) Elemen Pemahaman IPA
            </div>
            <p className="text-slate-800">
              "Pada akhir Fase D, peserta didik mampu mengidentifikasi sistem organisasi kehidupan serta melakukan analisis
              terhadap keterkaitan antara struktur organ dan fungsinya pada sistem gerak manusia, serta menerapkan pemahaman
              tersebut untuk memelihara kesehatan tubuh dan mencegah gangguan fungsi tubuh."
            </p>
          </div>

          {/* Tujuan Pembelajaran Modular */}
          <div>
            <h4 className="font-bold text-sm text-[#1E2C3A] mb-3">
              Alur 5 Tujuan Pembelajaran Spesifik (TP):
            </h4>
            <div className="space-y-2.5">
              <div className="p-3 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#4E6C54] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <strong className="text-slate-900 block font-semibold">TP 1: Tiga Pilar Sistem Gerak & 5 Fungsi Rangka</strong>
                  <span>Peserta didik mampu mengidentifikasi 3 pilar sistem gerak (tulang, sendi, otot) serta menganalisis 5 fungsi utama rangka dalam menopang kehidupan.</span>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#4E6C54] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <strong className="text-slate-900 block font-semibold">TP 2: Rangka Aksial vs Rangka Apendikular</strong>
                  <span>Peserta didik mampu membedakan kelompok tulang sumbu poros tubuh (aksial, ~80 tulang) dan anggota gerak (apendikular, ~126 tulang) melalui model anatomi interaktif.</span>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#4E6C54] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  3
                </span>
                <div>
                  <strong className="text-slate-900 block font-semibold">TP 3: Klasifikasi Sendi & Kinematika Diartrosis</strong>
                  <span>Peserta didik mampu mengelompokkan sendi berdasarkan mobilitas (sinartrosis, amfiartrosis, diartrosis) serta menganalisis 5 arah gerak sendi diartrosis pada organ tubuh.</span>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#4E6C54] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  4
                </span>
                <div>
                  <strong className="text-slate-900 block font-semibold">TP 4: Jaringan Otot & Simulasi Antagonis Siku</strong>
                  <span>Peserta didik mampu membandingkan histologi 3 jenis otot (lurik, polos, jantung) dan menyimulasikan kerja otot bisep dan trisep pada fleksi-ekstensi siku.</span>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#4E6C54] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  5
                </span>
                <div>
                  <strong className="text-slate-900 block font-semibold">TP 5: Analisis Gangguan & Pola Hidup Sehat</strong>
                  <span>Peserta didik mampu mendiagnosis kelainan gerak (skoliosis, kifosis, osteoporosis, fraktur) melalui studi kasus serta merumuskan kebiasaan ergonomis dan nutrisi pencegahannya.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Kriteria Ketercapaian */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <strong className="text-slate-900 block font-bold mb-1">
              Kriteria Ketercapaian Tujuan Pembelajaran (KKTP):
            </strong>
            <p className="text-slate-600">
              Siswa dinyatakan mencapai ketuntasan jika memperoleh nilai evaluasi formatif minimal <strong>75/100</strong> dan mampu menyelesaikan seluruh simulasi praktikum E-bones.
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-[#DFE3E6] bg-[#F9F9F7] rounded-b-2xl flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#1E2C3A] text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
