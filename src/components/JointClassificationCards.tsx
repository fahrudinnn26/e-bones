import React from 'react';

export const JointClassificationCards: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <div>
          <h3 className="text-base font-bold text-[#1E2C3A]">
            3 Kelompok Persendian Berdasarkan Derajat Geraknya
          </h3>
          <p className="text-xs text-slate-500">
            Perhatikan perbedaan struktur sambungan antar-tulang, jaringan penghubung, dan ada tidaknya rongga cairan sendi.
          </p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-600">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F1DCBA] border border-[#7D6242]" /> Tulang
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#CBE7F3] border border-[#5E9BB8]" /> Rawan & Sinovial
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5DDD0] border border-[#8E8272]" /> Serat Fibrosa / Ligamen
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. SINARTROSIS */}
        <div className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] text-xs flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700 uppercase">
              Tidak Bergerak
            </span>
            <span className="text-[10px] font-mono text-slate-500">Tanpa Rongga</span>
          </div>

          {/* Anatomical Bone & Suture Diagram */}
          <div className="w-full h-32 bg-white rounded-lg border border-[#DFE3E6] mb-3 p-1.5 flex items-center justify-center shadow-inner">
            <svg className="w-full h-full max-w-[230px]" viewBox="0 0 220 110">
              <defs>
                <linearGradient id="cls-bone" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FAF0DC" />
                  <stop offset="55%" stopColor="#EED8B4" />
                  <stop offset="100%" stopColor="#D3B586" />
                </linearGradient>
              </defs>
              {/* Left Cranial Bone Plate with jagged suture teeth */}
              <path
                d="M 16 20 Q 58 14 104 20 L 112 28 L 99 38 L 114 48 L 98 58 L 113 68 L 100 78 L 108 88 Q 58 94 16 86 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.5"
              />
              {/* Right Cranial Bone Plate tightly interlocked */}
              <path
                d="M 108 20 Q 160 14 204 20 L 204 86 Q 160 94 112 88 L 104 78 L 117 68 L 102 58 L 118 48 L 103 38 L 116 28 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.5"
              />
              {/* Dense Fibrous Suture Seam (Sinartrosis) */}
              <path
                d="M 106 20 L 114 28 L 101 38 L 116 48 L 100 58 L 115 68 L 102 78 L 110 88"
                fill="none"
                stroke="#8C7E6A"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <text x="58" y="55" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#5A452B">
                Tulang Frontal
              </text>
              <text x="160" y="55" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#5A452B">
                Tulang Parietal
              </text>
              <rect x="74" y="92" width="72" height="15" rx="4" fill="#E2E8F0" />
              <text x="110" y="102.5" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#334155">
                Sutura (Jaringan Fibrosa)
              </text>
            </svg>
          </div>

          <h4 className="text-sm font-bold text-[#1E2C3A] mb-1">
            1. Sinartrosis (Sendi Mati)
          </h4>
          <p className="text-slate-600 leading-relaxed mb-2 flex-1">
            Tulang-tulang bertaut rapat mengunci satu sama lain melalui jaringan ikat fibrosa padat sehingga tidak ada celah gerak.
          </p>
          <div className="p-2 rounded bg-white border border-slate-200 text-slate-700 italic text-[11px]">
            <strong>Contoh:</strong> Sutura antar-tulang tengkorak kepala.
          </div>
        </div>

        {/* 2. AMFIARTROSIS */}
        <div className="p-4 rounded-xl bg-[#F9F9F7] border border-[#DFE3E6] text-xs flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 uppercase">
              Gerakan Terbatas
            </span>
            <span className="text-[10px] font-mono text-slate-500">Bantalan Kartilago</span>
          </div>

          {/* Anatomical Vertebrae + Fibrocartilage Disc Diagram */}
          <div className="w-full h-32 bg-white rounded-lg border border-[#DFE3E6] mb-3 p-1.5 flex items-center justify-center shadow-inner">
            <svg className="w-full h-full max-w-[230px]" viewBox="0 0 220 110">
              {/* Upper Vertebra Body */}
              <path
                d="M 55 12 C 55 8, 130 8, 130 12 L 132 38 C 132 42, 53 42, 53 38 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.5"
              />
              {/* Upper Spinous Process */}
              <path
                d="M 130 18 L 176 24 C 180 26, 178 33, 172 34 L 132 34 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.4"
              />
              {/* Intervertebral Fibrocartilage Disc (Cakram Tulang Rawan) */}
              <rect x="52" y="42" width="81" height="16" rx="6" fill="#CBE7F3" stroke="#5E9BB8" strokeWidth="1.5" />
              <ellipse cx="92" cy="50" rx="18" ry="4" fill="#90C7DF" />
              {/* Lower Vertebra Body */}
              <path
                d="M 53 62 C 53 58, 132 58, 132 62 L 130 88 C 130 92, 55 92, 55 88 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.5"
              />
              {/* Lower Spinous Process */}
              <path
                d="M 131 66 L 176 74 C 180 76, 178 83, 172 84 L 130 84 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.4"
              />
              {/* Anterior & Posterior Longitudinal Ligaments */}
              <line x1="50" y1="14" x2="50" y2="88" stroke="#D5CBB8" strokeWidth="3.5" strokeLinecap="round" />
              <text x="92" y="28" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#5A452B">
                Ruas Vertebra
              </text>
              <text x="92" y="79" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#5A452B">
                Ruas Vertebra
              </text>
              <rect x="52" y="94" width="116" height="14" rx="4" fill="#FEF3C7" />
              <text x="110" y="103.5" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#92400E">
                Diskus Kartilago Fibrosa
              </text>
            </svg>
          </div>

          <h4 className="text-sm font-bold text-[#1E2C3A] mb-1">
            2. Amfiartrosis (Sendi Kaku)
          </h4>
          <p className="text-slate-600 leading-relaxed mb-2 flex-1">
            Dihubungkan oleh bantalan tulang rawan liat (kartilago fibrosa), memungkinkan sedikit gerakan lentur peredam getaran.
          </p>
          <div className="p-2 rounded bg-white border border-slate-200 text-slate-700 italic text-[11px]">
            <strong>Contoh:</strong> Diskus antar-ruas tulang belakang, simfisis pubis.
          </div>
        </div>

        {/* 3. DIARTROSIS */}
        <div className="p-4 rounded-xl bg-[#EBF2EC] border border-[#6B8E73]/40 text-xs flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#4E6C54] text-white uppercase">
              Gerak Bebas Leluasa
            </span>
            <span className="text-[10px] font-mono text-[#4E6C54]">Rongga Sinovial</span>
          </div>

          {/* Anatomical Synovial Joint Cross-Section Diagram */}
          <div className="w-full h-32 bg-white rounded-lg border border-[#6B8E73]/40 mb-3 p-1.5 flex items-center justify-center shadow-inner">
            <svg className="w-full h-full max-w-[230px]" viewBox="0 0 220 110">
              {/* Outer Fibrous Joint Capsule */}
              <path
                d="M 64 30 C 48 45, 48 65, 64 78 L 156 78 C 172 65, 172 45, 156 30 Z"
                fill="#E0F2FE"
                stroke="#9E9280"
                strokeWidth="3.5"
              />
              {/* Synovial Membrane inner lining */}
              <path
                d="M 66 34 C 54 46, 54 64, 66 74 L 154 74 C 166 64, 166 46, 154 34 Z"
                fill="#E8F6FC"
                stroke="#D96B5B"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              {/* Upper Long Bone Epiphysis */}
              <path
                d="M 86 6 L 86 24 C 74 30, 74 44, 110 44 C 146 44, 146 30, 134 24 L 134 6 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.5"
              />
              {/* Upper Hyaline Cartilage Cap */}
              <path
                d="M 79 37 C 86 46, 134 46, 141 37"
                fill="none"
                stroke="#7CC3DF"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {/* Lower Long Bone Epiphysis */}
              <path
                d="M 86 98 L 86 80 C 74 74, 74 62, 110 62 C 146 62, 146 74, 134 80 L 134 98 Z"
                fill="url(#cls-bone)"
                stroke="#7D6242"
                strokeWidth="1.5"
              />
              {/* Lower Hyaline Cartilage Cap */}
              <path
                d="M 79 67 C 86 59, 134 59, 141 67"
                fill="none"
                stroke="#7CC3DF"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {/* Callouts */}
              <text x="110" y="55" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369A1">
                Cairan Sinovial
              </text>
              <text x="30" y="52" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#57534E">
                Kapsul
              </text>
              <text x="30" y="61" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#57534E">
                Fibrosa
              </text>
              <text x="190" y="52" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#B91C1C">
                Membran
              </text>
              <text x="190" y="61" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#B91C1C">
                Sinovial
              </text>
              <rect x="64" y="93" width="92" height="14" rx="4" fill="#DCFCE7" />
              <text x="110" y="102.5" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#166534">
                Rawan Hialin & Ligamen
              </text>
            </svg>
          </div>

          <h4 className="text-sm font-bold text-[#1E2C3A] mb-1">
            3. Diartrosis (Sendi Gerak)
          </h4>
          <p className="text-slate-700 leading-relaxed mb-2 flex-1">
            Memiliki rongga sendi, kapsul fibrosa, ligamen elastis, membran sinovial, dan cairan pelumas sinovial agar gesekan minimal.
          </p>
          <div className="p-2 rounded bg-white border border-[#6B8E73]/30 text-slate-800 italic text-[11px]">
            <strong>Contoh:</strong> Siku, lutut, bahu, panggul, pergelangan tangan.
          </div>
        </div>
      </div>
    </div>
  );
};
