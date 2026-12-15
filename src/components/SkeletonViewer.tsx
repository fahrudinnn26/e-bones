import React, { useState } from 'react';
import { BonePart } from '../types';
import {
  Layers,
  Filter,
  ChevronRight,
  Info,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export interface SkeletonPosePart extends BonePart {
  boneShape: 'pipih' | 'pipa' | 'pendek' | 'tak_beraturan';
  protectedOrgan?: string;
}

export const SKELETON_PARTS: SkeletonPosePart[] = [
  {
    id: 'skull',
    name: 'Tengkorak & Wajah',
    latinName: 'Cranium & Viscerocranium',
    category: 'aksial',
    subCategory: 'Sumbu Kepala & Wajah',
    boneShape: 'pipih',
    count: 22,
    protectedOrgan: 'Otak besar, otak kecil, mata, & organ pendengaran',
    description:
      'Kotak pelindung kokoh tersusun atas 8 tulang kranial dan 14 tulang fasial (termasuk rahang bawah mandibula). Saling bertaut rapat tanpa celah gerak melalui sutura bergerigi (sendi mati).',
    functionText:
      'Membungkus dan memagari jaringan sistem saraf pusat dari benturan mekanis, menyediakan fosa bola mata dan rongga hidung, serta menjadi dasar perlekatan otot mimik wajah.',
    funFact:
      'Satu-satunya tulang tengkorak yang dapat digerakkan secara bebas adalah tulang rahang bawah (mandibula) melalui sendi temporomandibular untuk mengunyah dan berbicara.'
  },
  {
    id: 'shoulder',
    name: 'Gelang Bahu (Selangka & Belikat)',
    latinName: 'Cingulum Pectorale (Clavicula & Scapula)',
    category: 'apendikular',
    subCategory: 'Penyangga Ekstremitas Atas',
    boneShape: 'pipih',
    count: 4,
    protectedOrgan: 'Saraf pleksus brakialis & pembuluh darah aksilaris',
    description:
      'Terdiri dari sepasang tulang selangka (klavikula) berbentuk huruf S di bagian depan atas dada dan sepasang tulang belikat (skapula) berbentuk segitiga pipih di punggung atas.',
    functionText:
      'Menghubungkan lengan atas secara bebas ke rangka poros dada, menyediakan mangkuk sendi peluru glenoid yang memungkinkan rentang rotasi lengan paling leluasa di tubuh.',
    funFact:
      'Tulang belikat (skapula) tidak bersendi langsung dengan tulang belakang, melainkan mengapung di atas bantalan otot punggung sehingga lengan dapat berputar bebas.'
  },
  {
    id: 'ribs',
    name: 'Sangkar Rusuk & Tulang Dada',
    latinName: 'Thorax, Costae & Sternum',
    category: 'aksial',
    subCategory: 'Sangkar Rongga Dada (Toraks)',
    boneShape: 'pipih',
    count: 25,
    protectedOrgan: 'Jantung, paru-paru, & pembuluh darah aorta',
    description:
      'Terdiri atas 1 tulang dada (sternum: manubrium, korpus, taju pedang) dan 12 pasang tulang rusuk (7 pasang sejati, 3 pasang palsu, dan 2 pasang melayang).',
    functionText:
      'Membuat rongga elastis bertekanan negatif yang dapat mengembang dan mengempis seirama tarikan napas (pernapasan dada), sekaligus menjadi perisai benturan depan.',
    funFact:
      'Ujung depan rusuk dihubungkan ke sternum oleh tulang rawan kosta (cartilago costalis) lentur, memungkinkan rongga dada membesar saat menarik napas dalam.'
  },
  {
    id: 'spine',
    name: 'Ruas Tulang Belakang',
    latinName: 'Columna Vertebralis',
    category: 'aksial',
    subCategory: 'Batang Poros Tubuh (Vertebrae)',
    boneShape: 'tak_beraturan',
    count: 33,
    protectedOrgan: 'Sumsum tulang belakang (Medulla Spinalis)',
    description:
      'Pilar utama tubuh sepanjang poros longitudinal, terdiri dari 7 ruas leher (servikal), 12 ruas punggung (torakal), 5 ruas pinggang (lumbal), 5 ruas kelangkang (sakrum), dan 4 ruas ekor (koksigis).',
    functionText:
      'Menopang tegak berat kepala, bahu, dan dada; meredam benturan berjalan melalui struktur lengkung S fisiologis dan bantalan diskus bertulang rawan elastis.',
    funFact:
      'Dua ruas teratas leher dinamai Atlas (C1 - untuk gerakan mengangguk) dan Aksis (C2 - memiliki tonjolan pasak dens untuk gerakan menggeleng).'
  },
  {
    id: 'arms',
    name: 'Anggota Gerak Atas (Lengan & Tangan)',
    latinName: 'Humerus, Radius, Ulna & Ossa Manus',
    category: 'apendikular',
    subCategory: 'Ekstremitas Superior',
    boneShape: 'pipa',
    count: 60,
    protectedOrgan: 'Pembuluh darah brakialis & saraf medianus',
    description:
      'Mencakup tulang lengan atas (humerus), dua tulang lengan bawah (radius pengumpil & ulna hasta), 8 karpal pergelangan, 5 metakarpal telapak tangan, dan 14 falang ruas jari jemari.',
    functionText:
      'Memfasilitasi motorik halus dan manipulasi presisi: menggenggam, mengetik, menulis, melempar, mengangkat, serta gerakan memutar telapak tangan (pronasi dan supinasi).',
    funFact:
      'Hampir seperempat dari seluruh tulang tubuh manusia berada di kedua tangan (54 tulang), mencerminkan tingginya derajat presisi kerja tangan manusia.'
  },
  {
    id: 'pelvis',
    name: 'Gelang Panggul (Pelvis)',
    latinName: 'Cingulum Pelvicum (Ilium, Ischium, Pubis)',
    category: 'apendikular',
    subCategory: 'Penyangga Ekstremitas Bawah',
    boneShape: 'tak_beraturan',
    count: 2,
    protectedOrgan: 'Organ reproduksi, kandung kemih, & usus bagian bawah',
    description:
      'Mangkuk penopang kokoh yang terbentuk dari fusi tiga tulang: ilium (usus), ischium (duduk), dan pubis (kemaluan), bersendi erat dengan tulang kelangkang (sakrum).',
    functionText:
      'Mentransfer seluruh beban berat tubuh bagian atas ke kedua kaki, menyediakan mangkuk sendi peluru asetabulum yang dalam dan stabil untuk kepala tulang paha.',
    funFact:
      'Bentuk panggul wanita berevolusi lebih lebar, ceper, dan memiliki lengkung pubis lebih besar dari 90 derajat sebagai adaptasi melahirkan bayi.'
  },
  {
    id: 'legs',
    name: 'Anggota Gerak Bawah (Tungkai & Kaki)',
    latinName: 'Femur, Patella, Tibia, Fibula & Ossa Pedis',
    category: 'apendikular',
    subCategory: 'Ekstremitas Inferior',
    boneShape: 'pipa',
    count: 60,
    protectedOrgan: 'Arteri femoralis & saraf iskiadikus',
    description:
      'Mencakup tulang paha (femur - terpanjang dan terkuat), tempurung lutut (patela), tulang kering penopang beban (tibia), tulang betis (fibula), 7 tarsal pergelangan, 5 metatarsal, dan 14 falang jari kaki.',
    functionText:
      'Lokomosi utama menahan gravitasi bumi: berdiri tegak, melangkah, berlari, melompat, dan mendistribusikan beban pijakan melalui lengkung kaki bertulang rawan.',
    funFact:
      'Femur manusia lebih kuat dari balok beton bertulang dengan ketebalan yang sama; mampu menahan gaya vertikal hingga 30 kali berat badan saat melompat turun.'
  }
];

export const SkeletonViewer: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'all' | 'aksial' | 'apendikular'>('all');
  const [selectedPart, setSelectedPart] = useState<SkeletonPosePart>(SKELETON_PARTS[0]);
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [isCardHighlighted, setIsCardHighlighted] = useState<boolean>(false);

  const partMap = Object.fromEntries(SKELETON_PARTS.map(p => [p.id, p])) as Record<string, SkeletonPosePart>;

  const handleSelectPartById = (id: string) => {
    const part = partMap[id];
    if (!part) return;
    setSelectedPart(part);
    setIsCardHighlighted(true);
    setTimeout(() => setIsCardHighlighted(false), 2200);

    const el = document.getElementById('2d-bone-explanation-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const filteredParts = SKELETON_PARTS.filter(part => {
    if (filterMode === 'aksial') return part.category === 'aksial';
    if (filterMode === 'apendikular') return part.category === 'apendikular';
    return true;
  });

  // Helper returning dynamic SVG styling for a given bone group ID
  const getGroupProps = (id: string) => {
    const part = partMap[id];
    const isSelected = selectedPart.id === id;
    const isHovered = hoveredPartId === id;
    const isFilteredOut =
      (filterMode === 'aksial' && part.category !== 'aksial') ||
      (filterMode === 'apendikular' && part.category !== 'apendikular');

    const fillUrl =
      part.category === 'aksial' && filterMode === 'aksial'
        ? 'url(#skel-bone-aksial)'
        : part.category === 'apendikular' && filterMode === 'apendikular'
        ? 'url(#skel-bone-apendikular)'
        : isSelected
        ? 'url(#skel-bone-selected)'
        : isHovered
        ? 'url(#skel-bone-hover)'
        : 'url(#skel-bone-ivory)';

    const strokeColor = isSelected
      ? '#B45309'
      : isHovered
      ? '#D97706'
      : part.category === 'aksial' && filterMode === 'aksial'
      ? '#3F6248'
      : part.category === 'apendikular' && filterMode === 'apendikular'
      ? '#2C4C6B'
      : '#7B603F';

    return {
      onClick: () => handleSelectPartById(id),
      onMouseEnter: () => setHoveredPartId(id),
      onMouseLeave: () => setHoveredPartId(null),
      filter: isSelected
        ? 'url(#skel-glow-selected)'
        : isHovered
        ? 'url(#skel-glow-hover)'
        : 'url(#skel-drop-shadow)',
      className: `cursor-pointer transition-opacity duration-200 ${
        isFilteredOut ? 'opacity-20 pointer-events-none' : 'opacity-100'
      }`,
      fillUrl,
      strokeColor,
      strokeWidth: isSelected ? 2.1 : isHovered ? 1.85 : 1.35
    };
  };

  const skullP = getGroupProps('skull');
  const spineP = getGroupProps('spine');
  const ribsP = getGroupProps('ribs');
  const shoulderP = getGroupProps('shoulder');
  const armsP = getGroupProps('arms');
  const pelvisP = getGroupProps('pelvis');
  const legsP = getGroupProps('legs');

  const activePartLabel = hoveredPartId ? partMap[hoveredPartId] : selectedPart;

  return (
    <div className="bg-white rounded-2xl border border-[#DFE3E6] overflow-hidden shadow-xs">
      {/* Top Header Bar */}
      <div className="p-5 border-b border-[#DFE3E6] bg-white space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="text-[#1E2C3A] font-bold">Ilustrasi Anatomi Rangka Manusia</span>
              <span aria-hidden="true">·</span>
              <span>206 Tulang Dewasa</span>
              <span aria-hidden="true">·</span>
              <span>Klik Langsung Bagian Tulangnya</span>
            </div>
            <h3 className="text-xl font-bold text-[#1E2C3A] mt-0.5 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#4E6C54]" />
              Pengamatan Anatomi: Rangka Aksial & Rangka Apendikular
            </h3>
          </div>

          {/* Filter Controls for Category */}
          <div className="flex items-center gap-1.5 bg-[#F9F9F7] p-1.5 rounded-xl border border-[#DFE3E6]">
            <span className="text-xs font-semibold text-slate-500 px-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter Kelompok:
            </span>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterMode === 'all'
                  ? 'bg-[#1E2C3A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1E2C3A]'
              }`}
            >
              Semua (206)
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('aksial')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                filterMode === 'aksial'
                  ? 'bg-[#4E6C54] text-white shadow-xs'
                  : 'text-[#4E6C54] hover:bg-[#EBF2EC]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#6B8E73]" />
              Aksial (±80)
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('apendikular')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                filterMode === 'apendikular'
                  ? 'bg-[#3B5F7D] text-white shadow-xs'
                  : 'text-[#3B5F7D] hover:bg-slate-100'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#3B5F7D]" />
              Apendikular (±126)
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Klik langsung pada tulang tengkorak, sangkar rusuk, tulang belakang, gelang bahu, lengan, panggul, atau tungkai untuk menyorot dan melihat penjelasannya.
        </p>
      </div>

      {/* Main Interactive Anatomy Body Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 items-start">
        {/* Left Column: Custom Self-Drawn Interactive Anatomical SVG Skeleton */}
        <div className="lg:col-span-5 flex flex-col items-center bg-[#F9F9F7] p-5 rounded-2xl border border-[#DFE3E6]">
          <div className="flex items-center justify-between w-full mb-3 text-xs text-slate-600 px-1 flex-wrap gap-2">
            <span className="font-semibold text-slate-500">
              Anatomi Rangka Utuh
            </span>
            <span className="text-xs font-bold text-[#1E2C3A]">
              {hoveredPartId ? 'Sorot:' : 'Terpilih:'}{' '}
              <span className="text-[#D96B5B]">{activePartLabel.name}</span>
            </span>
          </div>

          {/* Color Category Micro Legend */}
          <div className="flex items-center justify-center gap-4 text-[10px] font-semibold text-slate-600 mb-3">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4E6C54]" /> Rangka Aksial (Poros)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B5F7D]" /> Rangka Apendikular (Gerak)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" /> Sedang Dipilih
            </span>
          </div>

          {/* Custom Drawn Anatomical Skeleton SVG */}
          <div className="w-full max-w-[360px] rounded-xl bg-white p-3 border border-[#DFE3E6] shadow-inner flex justify-center">
            <svg
              viewBox="0 0 360 720"
              className="w-full h-auto max-h-[620px] select-none"
              role="img"
              aria-label="Ilustrasi Interaktif Rangka Manusia Aksial dan Apendikular"
            >
              <defs>
                {/* Default Museum Ivory Bone Gradient */}
                <linearGradient id="skel-bone-ivory" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FAF0DC" />
                  <stop offset="55%" stopColor="#EED7B2" />
                  <stop offset="100%" stopColor="#D3B282" />
                </linearGradient>

                {/* Aksial Highlight Gradient (Soft Sage Ivory) */}
                <linearGradient id="skel-bone-aksial" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#EDF5EE" />
                  <stop offset="55%" stopColor="#D1E4D4" />
                  <stop offset="100%" stopColor="#A9C8AF" />
                </linearGradient>

                {/* Apendikular Highlight Gradient (Soft Slate-Blue Ivory) */}
                <linearGradient id="skel-bone-apendikular" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#EBF2F8" />
                  <stop offset="55%" stopColor="#CBDCEB" />
                  <stop offset="100%" stopColor="#9DBAD3" />
                </linearGradient>

                {/* Selected Bone Gradient (Same Natural Ivory, slightly brightened) */}
                <linearGradient id="skel-bone-selected" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FDF6E7" />
                  <stop offset="55%" stopColor="#F4DFBA" />
                  <stop offset="100%" stopColor="#DCBE8E" />
                </linearGradient>

                {/* Hovered Bone Gradient (Warm Ivory Luster) */}
                <linearGradient id="skel-bone-hover" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFF8EB" />
                  <stop offset="55%" stopColor="#F7E5C0" />
                  <stop offset="100%" stopColor="#E4C68E" />
                </linearGradient>

                {/* Filters */}
                <filter id="skel-drop-shadow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#1E2C3A" floodOpacity="0.12" />
                </filter>
                <filter id="skel-glow-selected" x="-25%" y="-25%" width="150%" height="150%">
                  <feDropShadow dx="0" dy="0" stdDeviation="3.2" floodColor="#B45309" floodOpacity="0.48" />
                </filter>
                <filter id="skel-glow-hover" x="-25%" y="-25%" width="150%" height="150%">
                  <feDropShadow dx="0" dy="0" stdDeviation="2.8" floodColor="#D97706" floodOpacity="0.4" />
                </filter>
              </defs>

              {/* Subtle Vertical Anatomical Axis Line (Aksial Reference) */}
              <line
                x1="180"
                y1="10"
                x2="180"
                y2="705"
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* =========================================================
                  1. RUAS TULANG BELAKANG (SPINE - AKSIAL)
                 ========================================================= */}
              <g
                onClick={spineP.onClick}
                onMouseEnter={spineP.onMouseEnter}
                onMouseLeave={spineP.onMouseLeave}
                filter={spineP.filter}
                className={spineP.className}
              >
                {/* Invisible wider hit-area behind spine for effortless clicking */}
                <rect x="164" y="108" width="32" height="260" rx="8" fill="transparent" />

                {/* Cervical & Thoracic & Lumbar Vertebrae Blocks (20 visible stacked segments) */}
                {Array.from({ length: 16 }).map((_, idx) => {
                  const y = 112 + idx * 14.2;
                  const w = idx < 4 ? 18 : idx < 11 ? 22 : 26;
                  const x = 180 - w / 2;
                  return (
                    <g key={idx}>
                      {/* Intervertebral cartilage disc */}
                      {idx > 0 && (
                        <rect
                          x={x + 2}
                          y={y - 3}
                          width={w - 4}
                          height="3.2"
                          rx="1.5"
                          fill="#BBDCEB"
                        />
                      )}
                      {/* Transverse processes */}
                      <line
                        x1={x - 5}
                        y1={y + 5.5}
                        x2={x + w + 5}
                        y2={y + 5.5}
                        stroke={spineP.strokeColor}
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      {/* Vertebral body */}
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height="11"
                        rx="3.5"
                        fill={spineP.fillUrl}
                        stroke={spineP.strokeColor}
                        strokeWidth={spineP.strokeWidth}
                      />
                    </g>
                  );
                })}

                {/* Sacrum & Coccyx wedge */}
                <path
                  d="M 164 338 Q 180 334 196 338 L 188 372 Q 180 382 172 372 Z"
                  fill={spineP.fillUrl}
                  stroke={spineP.strokeColor}
                  strokeWidth={spineP.strokeWidth}
                />
                {/* Sacral foramina dots */}
                <circle cx="174" cy="349" r="1.5" fill={spineP.strokeColor} />
                <circle cx="186" cy="349" r="1.5" fill={spineP.strokeColor} />
                <circle cx="176" cy="359" r="1.3" fill={spineP.strokeColor} />
                <circle cx="184" cy="359" r="1.3" fill={spineP.strokeColor} />
              </g>

              {/* =========================================================
                  2. GELANG BAHU: SKAPULA & KLAVIKULA (SHOULDER - APENDIKULAR)
                 ========================================================= */}
              <g
                onClick={shoulderP.onClick}
                onMouseEnter={shoulderP.onMouseEnter}
                onMouseLeave={shoulderP.onMouseLeave}
                filter={shoulderP.filter}
                className={shoulderP.className}
              >
                {/* Left Scapula (Belikat Kiri - dorsal behind upper ribs) */}
                <path
                  d="M 110 156 C 102 162, 108 188, 128 216 C 138 220, 146 200, 142 168 C 134 156, 118 152, 110 156 Z"
                  fill={shoulderP.fillUrl}
                  stroke={shoulderP.strokeColor}
                  strokeWidth={shoulderP.strokeWidth}
                />
                {/* Right Scapula (Belikat Kanan) */}
                <path
                  d="M 250 156 C 258 162, 252 188, 232 216 C 222 220, 214 200, 218 168 C 226 156, 242 152, 250 156 Z"
                  fill={shoulderP.fillUrl}
                  stroke={shoulderP.strokeColor}
                  strokeWidth={shoulderP.strokeWidth}
                />
                {/* Left Clavicle (S-curve Selangka Kiri) */}
                <path
                  d="M 172 150 C 154 142, 130 144, 108 152 C 104 154, 106 160, 111 159 C 132 152, 154 151, 171 157 Z"
                  fill={shoulderP.fillUrl}
                  stroke={shoulderP.strokeColor}
                  strokeWidth={shoulderP.strokeWidth}
                />
                {/* Right Clavicle (S-curve Selangka Kanan) */}
                <path
                  d="M 188 150 C 206 142, 230 144, 252 152 C 256 154, 254 160, 249 159 C 228 152, 206 151, 189 157 Z"
                  fill={shoulderP.fillUrl}
                  stroke={shoulderP.strokeColor}
                  strokeWidth={shoulderP.strokeWidth}
                />
              </g>

              {/* =========================================================
                  3. SANGKAR RUSUK & TULANG DADA (RIBS & STERNUM - AKSIAL)
                 ========================================================= */}
              <g
                onClick={ribsP.onClick}
                onMouseEnter={ribsP.onMouseEnter}
                onMouseLeave={ribsP.onMouseLeave}
                filter={ribsP.filter}
                className={ribsP.className}
              >
                {/* 10 Pairs of Rib Arches + 2 Floating Pairs */}
                {[
                  { y: 158, w: 38, cy: 154, ey: 162, attach: true },
                  { y: 170, w: 48, cy: 166, ey: 176, attach: true },
                  { y: 183, w: 55, cy: 179, ey: 192, attach: true },
                  { y: 196, w: 60, cy: 193, ey: 208, attach: true },
                  { y: 209, w: 63, cy: 207, ey: 224, attach: true },
                  { y: 222, w: 64, cy: 221, ey: 238, attach: true },
                  { y: 235, w: 62, cy: 236, ey: 250, attach: true },
                  { y: 248, w: 58, cy: 250, ey: 261, attach: false },
                  { y: 260, w: 51, cy: 263, ey: 269, attach: false },
                  { y: 271, w: 42, cy: 274, ey: 276, attach: false }
                ].map((r, i) => (
                  <g key={i}>
                    {/* Left rib */}
                    <path
                      d={`M 171 ${r.y} C ${170 - r.w} ${r.cy}, ${172 - r.w} ${r.ey}, ${
                        r.attach ? 174 : 174 - r.w * 0.45
                      } ${r.ey + (r.attach ? 2 : 0)}`}
                      fill="none"
                      stroke={ribsP.strokeColor}
                      strokeWidth="7.5"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M 171 ${r.y} C ${170 - r.w} ${r.cy}, ${172 - r.w} ${r.ey}, ${
                        r.attach ? 174 : 174 - r.w * 0.45
                      } ${r.ey + (r.attach ? 2 : 0)}`}
                      fill="none"
                      stroke={ribsP.fillUrl}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    {/* Right rib */}
                    <path
                      d={`M 189 ${r.y} C ${190 + r.w} ${r.cy}, ${188 + r.w} ${r.ey}, ${
                        r.attach ? 186 : 186 + r.w * 0.45
                      } ${r.ey + (r.attach ? 2 : 0)}`}
                      fill="none"
                      stroke={ribsP.strokeColor}
                      strokeWidth="7.5"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M 189 ${r.y} C ${190 + r.w} ${r.cy}, ${188 + r.w} ${r.ey}, ${
                        r.attach ? 186 : 186 + r.w * 0.45
                      } ${r.ey + (r.attach ? 2 : 0)}`}
                      fill="none"
                      stroke={ribsP.fillUrl}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Floating Ribs (Pairs 11 & 12) */}
                {[282, 293].map((fy, idx) => {
                  const fw = idx === 0 ? 32 : 23;
                  return (
                    <g key={fy}>
                      <path
                        d={`M 169 ${fy} Q ${169 - fw} ${fy + 5} ${169 - fw} ${fy + 10}`}
                        fill="none"
                        stroke={ribsP.strokeColor}
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M 169 ${fy} Q ${169 - fw} ${fy + 5} ${169 - fw} ${fy + 10}`}
                        fill="none"
                        stroke={ribsP.fillUrl}
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M 191 ${fy} Q ${191 + fw} ${fy + 5} ${191 + fw} ${fy + 10}`}
                        fill="none"
                        stroke={ribsP.strokeColor}
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M 191 ${fy} Q ${191 + fw} ${fy + 5} ${191 + fw} ${fy + 10}`}
                        fill="none"
                        stroke={ribsP.fillUrl}
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}

                {/* Sternum (Manubrium, Body, Xiphoid Process) */}
                <path
                  d="M 171 150 Q 180 154 189 150 L 187 170 L 185 232 L 180 248 L 175 232 L 173 170 Z"
                  fill={ribsP.fillUrl}
                  stroke={ribsP.strokeColor}
                  strokeWidth={ribsP.strokeWidth}
                />
              </g>

              {/* =========================================================
                  4. TENGKORAK & WAJAH (SKULL - AKSIAL)
                 ========================================================= */}
              <g
                onClick={skullP.onClick}
                onMouseEnter={skullP.onMouseEnter}
                onMouseLeave={skullP.onMouseLeave}
                filter={skullP.filter}
                className={skullP.className}
              >
                {/* Cranium Dome & Zygomatic Arches & Maxilla */}
                <path
                  d="M 180 18 C 152 18, 144 40, 145 60 C 146 72, 152 80, 156 86 L 160 104 Q 180 112 200 104 L 204 86 C 208 80, 214 72, 215 60 C 216 40, 208 18, 180 18 Z"
                  fill={skullP.fillUrl}
                  stroke={skullP.strokeColor}
                  strokeWidth={skullP.strokeWidth}
                />
                {/* Cranial suture seam */}
                <path
                  d="M 152 44 Q 180 34 208 44"
                  fill="none"
                  stroke={skullP.strokeColor}
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                  opacity="0.7"
                />
                {/* Eye Sockets (Orbits) */}
                <ellipse cx="167" cy="60" rx="8.5" ry="7.5" fill="#2A3441" stroke={skullP.strokeColor} strokeWidth="1" />
                <ellipse cx="193" cy="60" rx="8.5" ry="7.5" fill="#2A3441" stroke={skullP.strokeColor} strokeWidth="1" />
                {/* Nasal Cavity */}
                <path d="M 180 65 L 175 78 L 185 78 Z" fill="#2A3441" />
                {/* Mandible (Lower Jaw) */}
                <path
                  d="M 157 82 L 161 106 Q 180 116 199 106 L 203 82 L 196 86 L 193 96 Q 180 100 167 96 L 164 86 Z"
                  fill={skullP.fillUrl}
                  stroke={skullP.strokeColor}
                  strokeWidth={skullP.strokeWidth}
                />
                {/* Teeth Line */}
                <rect x="168" y="86" width="24" height="8" rx="2" fill="#FFFDF8" stroke={skullP.strokeColor} strokeWidth="0.9" />
                <line x1="168" y1="90" x2="192" y2="90" stroke={skullP.strokeColor} strokeWidth="0.7" />
                {[172, 176, 180, 184, 188].map(tx => (
                  <line key={tx} x1={tx} y1="86" x2={tx} y2="94" stroke={skullP.strokeColor} strokeWidth="0.6" />
                ))}
              </g>

              {/* =========================================================
                  5. GELANG PANGGUL (PELVIS - APENDIKULAR)
                 ========================================================= */}
              <g
                onClick={pelvisP.onClick}
                onMouseEnter={pelvisP.onMouseEnter}
                onMouseLeave={pelvisP.onMouseLeave}
                filter={pelvisP.filter}
                className={pelvisP.className}
              >
                {/* Pelvis Left & Right Ilium + Ischium + Pubis */}
                <path
                  d="M 164 338 C 145 316, 118 320, 114 344 C 112 362, 126 376, 134 388 C 138 398, 148 402, 158 396 C 166 392, 172 384, 178 382 L 178 368 C 170 364, 166 352, 164 338 Z"
                  fill={pelvisP.fillUrl}
                  stroke={pelvisP.strokeColor}
                  strokeWidth={pelvisP.strokeWidth}
                />
                <path
                  d="M 196 338 C 215 316, 242 320, 246 344 C 248 362, 234 376, 226 388 C 222 398, 212 402, 202 396 C 194 392, 188 384, 182 382 L 182 368 C 190 364, 194 352, 196 338 Z"
                  fill={pelvisP.fillUrl}
                  stroke={pelvisP.strokeColor}
                  strokeWidth={pelvisP.strokeWidth}
                />
                {/* Obturator Foramina (holes inside pelvic floor) */}
                <ellipse cx="152" cy="382" rx="7" ry="6" fill="#FFFFFF" stroke={pelvisP.strokeColor} strokeWidth="1.2" />
                <ellipse cx="208" cy="382" rx="7" ry="6" fill="#FFFFFF" stroke={pelvisP.strokeColor} strokeWidth="1.2" />
                {/* Pubic Symphysis Cartilage */}
                <rect x="177.5" y="369" width="5" height="14" rx="2" fill="#BBDCEB" stroke="#5E9BB8" strokeWidth="0.9" />
              </g>

              {/* =========================================================
                  6. ANGGOTA GERAK ATAS: LENGAN & TANGAN (ARMS - APENDIKULAR)
                 ========================================================= */}
              <g
                onClick={armsP.onClick}
                onMouseEnter={armsP.onMouseEnter}
                onMouseLeave={armsP.onMouseLeave}
                filter={armsP.filter}
                className={armsP.className}
              >
                {/* LEFT ARM (Viewer's left) */}
                {/* Left Humerus */}
                <path
                  d="M 106 156 C 98 156, 94 166, 98 175 L 86 258 C 82 264, 84 270, 92 270 C 100 270, 102 263, 98 258 L 109 175 C 113 166, 112 156, 106 156 Z"
                  fill={armsP.fillUrl}
                  stroke={armsP.strokeColor}
                  strokeWidth={armsP.strokeWidth}
                />
                {/* Left Radius & Ulna */}
                <path
                  d="M 86 271 L 67 354 C 65 359, 71 361, 73 355 L 92 273 Z"
                  fill={armsP.fillUrl}
                  stroke={armsP.strokeColor}
                  strokeWidth={armsP.strokeWidth}
                />
                <path
                  d="M 94 271 L 76 355 C 75 360, 81 361, 83 355 L 99 273 Z"
                  fill={armsP.fillUrl}
                  stroke={armsP.strokeColor}
                  strokeWidth={armsP.strokeWidth}
                />
                {/* Left Wrist & Hand Bones */}
                <ellipse cx="73" cy="364" rx="8" ry="5" fill={armsP.fillUrl} stroke={armsP.strokeColor} strokeWidth="1.2" />
                {[
                  { x1: 81, y1: 367, x2: 88, y2: 392 }, // Thumb
                  { x1: 77, y1: 369, x2: 78, y2: 412 }, // Index
                  { x1: 73, y1: 369, x2: 70, y2: 416 }, // Middle
                  { x1: 69, y1: 369, x2: 63, y2: 411 }, // Ring
                  { x1: 65, y1: 368, x2: 57, y2: 401 }  // Pinky
                ].map((f, idx) => (
                  <line
                    key={idx}
                    x1={f.x1}
                    y1={f.y1}
                    x2={f.x2}
                    y2={f.y2}
                    stroke={armsP.strokeColor}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                ))}
                {[
                  { x1: 81, y1: 367, x2: 88, y2: 392 },
                  { x1: 77, y1: 369, x2: 78, y2: 412 },
                  { x1: 73, y1: 369, x2: 70, y2: 416 },
                  { x1: 69, y1: 369, x2: 63, y2: 411 },
                  { x1: 65, y1: 368, x2: 57, y2: 401 }
                ].map((f, idx) => (
                  <line
                    key={`in-${idx}`}
                    x1={f.x1}
                    y1={f.y1}
                    x2={f.x2}
                    y2={f.y2}
                    stroke={armsP.fillUrl}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                ))}

                {/* RIGHT ARM (Viewer's right - mirrored) */}
                <path
                  d="M 254 156 C 262 156, 266 166, 262 175 L 274 258 C 278 264, 276 270, 268 270 C 260 270, 258 263, 262 258 L 251 175 C 247 166, 248 156, 254 156 Z"
                  fill={armsP.fillUrl}
                  stroke={armsP.strokeColor}
                  strokeWidth={armsP.strokeWidth}
                />
                <path
                  d="M 274 271 L 293 354 C 295 359, 289 361, 287 355 L 268 273 Z"
                  fill={armsP.fillUrl}
                  stroke={armsP.strokeColor}
                  strokeWidth={armsP.strokeWidth}
                />
                <path
                  d="M 266 271 L 284 355 C 285 360, 279 361, 277 355 L 261 273 Z"
                  fill={armsP.fillUrl}
                  stroke={armsP.strokeColor}
                  strokeWidth={armsP.strokeWidth}
                />
                <ellipse cx="287" cy="364" rx="8" ry="5" fill={armsP.fillUrl} stroke={armsP.strokeColor} strokeWidth="1.2" />
                {[
                  { x1: 279, y1: 367, x2: 272, y2: 392 },
                  { x1: 283, y1: 369, x2: 282, y2: 412 },
                  { x1: 287, y1: 369, x2: 290, y2: 416 },
                  { x1: 291, y1: 369, x2: 297, y2: 411 },
                  { x1: 295, y1: 368, x2: 303, y2: 401 }
                ].map((f, idx) => (
                  <line
                    key={idx}
                    x1={f.x1}
                    y1={f.y1}
                    x2={f.x2}
                    y2={f.y2}
                    stroke={armsP.strokeColor}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                ))}
                {[
                  { x1: 279, y1: 367, x2: 272, y2: 392 },
                  { x1: 283, y1: 369, x2: 282, y2: 412 },
                  { x1: 287, y1: 369, x2: 290, y2: 416 },
                  { x1: 291, y1: 369, x2: 297, y2: 411 },
                  { x1: 295, y1: 368, x2: 303, y2: 401 }
                ].map((f, idx) => (
                  <line
                    key={`rin-${idx}`}
                    x1={f.x1}
                    y1={f.y1}
                    x2={f.x2}
                    y2={f.y2}
                    stroke={armsP.fillUrl}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {/* =========================================================
                  7. ANGGOTA GERAK BAWAH: TUNGKAI & KAKI (LEGS - APENDIKULAR)
                 ========================================================= */}
              <g
                onClick={legsP.onClick}
                onMouseEnter={legsP.onMouseEnter}
                onMouseLeave={legsP.onMouseLeave}
                filter={legsP.filter}
                className={legsP.className}
              >
                {/* LEFT LEG */}
                {/* Left Femur (ball head + neck + trochanter + shaft + condyles) */}
                <path
                  d="M 137 374 C 130 374, 128 384, 134 388 L 122 392 C 117 394, 118 408, 123 414 L 140 508 C 136 515, 138 522, 149 522 C 160 522, 162 515, 158 508 L 138 402 L 143 390 C 148 384, 144 374, 137 374 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth={legsP.strokeWidth}
                />
                {/* Left Patella (Kneecap) */}
                <ellipse cx="149" cy="517" rx="6.5" ry="7.5" fill={legsP.fillUrl} stroke={legsP.strokeColor} strokeWidth="1.3" />
                {/* Left Tibia (Medial thicker shinbone) */}
                <path
                  d="M 141 527 C 138 532, 141 539, 144 544 L 143 650 C 140 656, 142 662, 149 662 C 156 662, 158 656, 155 650 L 155 544 C 158 539, 161 532, 158 527 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth={legsP.strokeWidth}
                />
                {/* Left Fibula (Lateral slender bone) */}
                <path
                  d="M 136 534 L 135 656 C 135 660, 140 660, 140 656 L 141 534 C 141 530, 136 530, 136 534 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth={legsP.strokeWidth}
                />
                {/* Left Tarsals & Metatarsals & Toes */}
                <path
                  d="M 136 664 Q 147 660 157 666 L 160 684 Q 146 692 130 686 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth="1.2"
                />
                {[132, 138, 144, 150, 156].map((tx, idx) => (
                  <line
                    key={idx}
                    x1={tx}
                    y1="686"
                    x2={tx + (idx === 4 ? 1 : -1)}
                    y2={idx === 4 ? 702 : 700 - idx * 0.5}
                    stroke={legsP.strokeColor}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                ))}
                {[132, 138, 144, 150, 156].map((tx, idx) => (
                  <line
                    key={`lt-${idx}`}
                    x1={tx}
                    y1="686"
                    x2={tx + (idx === 4 ? 1 : -1)}
                    y2={idx === 4 ? 702 : 700 - idx * 0.5}
                    stroke={legsP.fillUrl}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                ))}

                {/* RIGHT LEG (Mirrored) */}
                <path
                  d="M 223 374 C 230 374, 232 384, 226 388 L 238 392 C 243 394, 242 408, 237 414 L 220 508 C 224 515, 222 522, 211 522 C 200 522, 198 515, 202 508 L 222 402 L 217 390 C 212 384, 216 374, 223 374 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth={legsP.strokeWidth}
                />
                <ellipse cx="211" cy="517" rx="6.5" ry="7.5" fill={legsP.fillUrl} stroke={legsP.strokeColor} strokeWidth="1.3" />
                <path
                  d="M 219 527 C 222 532, 219 539, 216 544 L 217 650 C 220 656, 218 662, 211 662 C 204 662, 202 656, 205 650 L 205 544 C 202 539, 199 532, 202 527 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth={legsP.strokeWidth}
                />
                <path
                  d="M 224 534 L 225 656 C 225 660, 220 660, 220 656 L 219 534 C 219 530, 224 530, 224 534 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth={legsP.strokeWidth}
                />
                <path
                  d="M 224 664 Q 213 660 203 666 L 200 684 Q 214 692 230 686 Z"
                  fill={legsP.fillUrl}
                  stroke={legsP.strokeColor}
                  strokeWidth="1.2"
                />
                {[228, 222, 216, 210, 204].map((tx, idx) => (
                  <line
                    key={idx}
                    x1={tx}
                    y1="686"
                    x2={tx + (idx === 4 ? -1 : 1)}
                    y2={idx === 4 ? 702 : 700 - idx * 0.5}
                    stroke={legsP.strokeColor}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                ))}
                {[228, 222, 216, 210, 204].map((tx, idx) => (
                  <line
                    key={`rt-${idx}`}
                    x1={tx}
                    y1="686"
                    x2={tx + (idx === 4 ? -1 : 1)}
                    y2={idx === 4 ? 702 : 700 - idx * 0.5}
                    stroke={legsP.fillUrl}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                ))}
              </g>
            </svg>
          </div>

          <p className="text-[11px] text-slate-500 mt-3 text-center">
            Sentuh atau klik bagian tulang mana saja pada ilustrasi rangka di atas untuk membuka detail penjelasannya.
          </p>
        </div>

        {/* Right / Bottom Column: Detailed Bone Inspector Side Panel */}
        <div className="lg:col-span-7 space-y-4">
          {/* Quick Select Buttons matching anatomical parts */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2">
              Pilih Bagian Tulang pada Rangka:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {filteredParts.map(part => {
                const active = selectedPart.id === part.id;
                const isAxial = part.category === 'aksial';
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => handleSelectPartById(part.id)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-2 border ${
                      active
                        ? 'bg-[#1E2C3A] text-white border-[#1E2C3A] shadow-xs'
                        : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-slate-100 hover:text-[#1E2C3A]'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${isAxial ? 'bg-[#4E6C54]' : 'bg-[#3B5F7D]'}`} />
                    {part.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Connected Inspector Card */}
          <div
            id="2d-bone-explanation-panel"
            className={`p-5 rounded-xl border transition-all duration-300 ${
              isCardHighlighted
                ? 'bg-amber-50/70 border-[#D96B5B] ring-4 ring-[#D96B5B]/30 shadow-md'
                : 'bg-white border-[#DFE3E6] shadow-xs'
            }`}
          >
            {isCardHighlighted && (
              <div className="mb-3 px-3 py-1.5 rounded-lg bg-[#D96B5B] text-white text-xs font-bold flex items-center justify-between shadow-2xs">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                  Bagian Tulang Dipilih dari Ilustrasi Rangka:
                </span>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono">Terhubung</span>
              </div>
            )}

            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${
                      selectedPart.category === 'aksial'
                        ? 'bg-[#EBF2EC] text-[#4E6C54]'
                        : 'bg-sky-50 text-sky-800'
                    }`}
                  >
                    Rangka {selectedPart.category.toUpperCase()} • {selectedPart.subCategory}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase bg-slate-100 px-2 py-0.5 rounded">
                    Bentuk: {selectedPart.boneShape}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1E2C3A]">
                  {selectedPart.name}
                </h3>
                <p className="text-xs font-mono text-slate-500 italic">
                  {selectedPart.latinName}
                </p>
              </div>

              <div className="text-right bg-[#F9F9F7] px-3 py-1.5 rounded-lg border border-[#DFE3E6]">
                <span className="text-[10px] text-slate-400 block font-semibold">Estimasi Jumlah</span>
                <span className="text-sm font-bold text-[#4E6C54]">
                  ± {selectedPart.count} Tulang
                </span>
              </div>
            </div>

            {/* Protected Organ Callout */}
            {selectedPart.protectedOrgan && (
              <div className="mt-3 p-2.5 rounded-lg bg-[#F9F9F7] border border-slate-200 text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#4E6C54] flex-shrink-0" />
                <span className="text-[#1E2C3A]">
                  <strong>Organ Vital yang Dilindungi:</strong> {selectedPart.protectedOrgan}
                </span>
              </div>
            )}

            <div className="mt-4 space-y-3 text-xs leading-relaxed">
              <div className="p-3.5 rounded-lg bg-[#F9F9F7] border border-[#DFE3E6]">
                <h5 className="font-bold text-[#1E2C3A] mb-1 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#4E6C54]" />
                  Morfologi & Susunan Tulang
                </h5>
                <p className="text-slate-700">{selectedPart.description}</p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F9F9F7] border border-slate-200">
                <h5 className="font-bold text-[#1E2C3A] mb-1 flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#D96B5B]" />
                  Fungsi Fisiologis & Mekanis Utama
                </h5>
                <p className="text-slate-800 font-medium">{selectedPart.functionText}</p>
              </div>

              {selectedPart.funFact && (
                <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200">
                  <h5 className="font-bold text-amber-900 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    Fakta Biologis & Sains Klinis
                  </h5>
                  <p className="text-amber-950">{selectedPart.funFact}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
