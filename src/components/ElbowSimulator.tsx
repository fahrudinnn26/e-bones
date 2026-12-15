import React, { useState, useEffect } from 'react';
import { Activity, Play, Pause, RotateCcw, Eye, ZoomIn } from 'lucide-react';

type HighlightPart = 'none' | 'bisep' | 'trisep' | 'sendi' | 'tulang';

export const ElbowSimulator: React.FC = () => {
  // Slider value: 0 (Full Flexion 40° / Menekuk) to 100 (Full Extension 175° / Lurus)
  const [sliderVal, setSliderVal] = useState<number>(15);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playDirection, setPlayDirection] = useState<'forward' | 'backward'>('forward');
  const [hoveredPart, setHoveredPart] = useState<HighlightPart>('none');
  const [selectedPart, setSelectedPart] = useState<HighlightPart>('none');

  // Smooth animation loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setSliderVal(prev => {
        if (playDirection === 'forward') {
          if (prev >= 99) {
            setPlayDirection('backward');
            return 99;
          }
          return Math.min(100, prev + 0.9);
        } else {
          if (prev <= 1) {
            setPlayDirection('forward');
            return 1;
          }
          return Math.max(0, prev - 0.9);
        }
      });
    }, 28);

    return () => clearInterval(interval);
  }, [isPlaying, playDirection]);

  // Factor from 0 (flexion 40°) to 1 (extension 175°)
  const factor = sliderVal / 100;

  // Educational readout angle: 40° (flexed) to 175° (straight)
  const elbowAngle = Math.round(40 + factor * 135);

  // =========================================================================
  // ANATOMICAL KINEMATICS & TRIGONOMETRY (ViewBox 430 x 300)
  // =========================================================================
  // Shoulder center: (118, 56), Elbow pivot (Trochlea Humerus): (152, 188)
  // Upward humerus vector angle = -103.4° (pointing from elbow toward shoulder)
  const pivotX = 152;
  const pivotY = 188;
  const forearmAngleDeg = -103.4 + elbowAngle;
  const forearmRad = (forearmAngleDeg * Math.PI) / 180;
  const cosA = Math.cos(forearmRad);
  const sinA = Math.sin(forearmRad);

  // Transform helper from local forearm space (0,0 = elbow pivot) to SVG world space
  const toWorld = (lx: number, ly: number): [number, number] => [
    pivotX + lx * cosA - ly * sinA,
    pivotY + lx * sinA + ly * cosA
  ];

  // Key tendon insertion landmarks on the rotating forearm
  const [bicepsTendonEndX, bicepsTendonEndY] = toWorld(38, -7); // Radial tuberosity (anterior)
  const [olecranonTipX, olecranonTipY] = toWorld(-17, 5); // Olecranon process (posterior)

  // Muscle belly origin & insertion junction points (leaving clean tendon ends)
  // 1. BICEPS (Anterior/Right side of humerus)
  const bicepsOriginX = 135;
  const bicepsOriginY = 66;
  const bicepsBellyStartX = 143;
  const bicepsBellyStartY = 82;
  // Belly ends 18px short of radial tuberosity so tendon stretches visibly
  const bicepsBellyEndX = bicepsTendonEndX + (bicepsOriginX - bicepsTendonEndX) * 0.22;
  const bicepsBellyEndY = bicepsTendonEndY + (bicepsOriginY - bicepsTendonEndY) * 0.22;

  // 2. TRICEPS (Posterior/Left side of humerus)
  const tricepsOriginX = 104;
  const tricepsOriginY = 72;
  const tricepsBellyStartX = 107;
  const tricepsBellyStartY = 88;
  const tricepsBellyEndX = olecranonTipX + (tricepsOriginX - olecranonTipX) * 0.26;
  const tricepsBellyEndY = olecranonTipY + (tricepsOriginY - olecranonTipY) * 0.26;

  // Dynamic fusiform muscle belly builder (produces organic spindle silhouette + fiber paths)
  const buildMuscleBelly = (
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    outerOffset: number,
    innerOffset: number
  ) => {
    const dx = ex - sx;
    const dy = ey - sy;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    // Perpendicular vector pointing right/anterior when vector goes downward
    const nx = uy;
    const ny = -ux;

    const midX = (sx + ex) / 2;
    const midY = (sy + ey) / 2;

    const c1x = midX + nx * outerOffset;
    const c1y = midY + ny * outerOffset;
    const c2x = midX + nx * innerOffset;
    const c2y = midY + ny * innerOffset;

    const outline = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)} Z`;

    // Muscle fiber striations inside the belly
    const fibers = [-0.55, -0.25, 0.05, 0.35, 0.65].map(t => {
      const fOffset = (outerOffset + innerOffset) / 2 + t * ((outerOffset - innerOffset) / 2);
      const fx = midX + nx * fOffset;
      const fy = midY + ny * fOffset;
      return `M ${(sx + ux * 4).toFixed(1)} ${(sy + uy * 4).toFixed(1)} Q ${fx.toFixed(1)} ${fy.toFixed(1)} ${(ex - ux * 4).toFixed(1)} ${(ey - uy * 4).toFixed(1)}`;
    });

    return { outline, fibers };
  };

  // Biceps contracts when factor < 0.5 (bulges outward to +X/anterior)
  const bicepsContractRatio = Math.max(0, 1 - factor * 1.15);
  const bicepsOuter = 20 + bicepsContractRatio * 14; // +20 to +34 px bulge
  const bicepsInner = -2 - bicepsContractRatio * 4;
  const bicepsGeo = buildMuscleBelly(
    bicepsBellyStartX,
    bicepsBellyStartY,
    bicepsBellyEndX,
    bicepsBellyEndY,
    bicepsOuter,
    bicepsInner
  );

  // Triceps contracts when factor >= 0.5 (bulges outward to -X/posterior)
  const tricepsContractRatio = Math.max(0, factor * 1.15 - 0.15);
  const tricepsOuter = -16 - tricepsContractRatio * 13; // -16 to -29 px posterior bulge
  const tricepsInner = 3 + tricepsContractRatio * 3;
  const tricepsGeo = buildMuscleBelly(
    tricepsBellyStartX,
    tricepsBellyStartY,
    tricepsBellyEndX,
    tricepsBellyEndY,
    tricepsOuter,
    tricepsInner
  );

  // Physiological State & Colors
  const isFlexing = factor < 0.5;
  const bicepsActive = isFlexing;
  const tricepsActive = !isFlexing;

  const bicepsStatus = bicepsActive
    ? 'KONTRAKSI (Memendek, mengeras & menggembung menarik radius ke atas)'
    : 'RELAKSASI (Memanjang & mengendur mengikuti tarikan trisep)';

  const tricepsStatus = tricepsActive
    ? 'KONTRAKSI (Memendek & menebal menarik tonjolan olekranon ulna)'
    : 'RELAKSASI (Memanjang & mengendur saat lengan menekuk)';

  const motionType =
    elbowAngle <= 65
      ? 'FLEKSI PENUH (Menekuk)'
      : elbowAngle < 115
      ? 'POSISI FLEKSI 90°'
      : 'EKSTENSI SIKU (Melurus)';

  const activeInspect = selectedPart !== 'none' ? selectedPart : hoveredPart;

  // Hand end coordinate for the angle arc indicator
  const [arcStartX, arcStartY] = [pivotX - 7, pivotY - 29]; // Upward along humerus (-103.4°, r=30)
  const [arcEndX, arcEndY] = toWorld(30, 0);

  return (
    <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
      {/* Header & Play Controls */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#1E2C3A] flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#6B8E73]" />
            Simulator Anatomi Tulang, Sendi & Otot Antagonis Siku
          </h3>
          <p className="text-xs text-slate-500">
            Geser tuas sudut atau putar otomatis untuk mengamati kontraksi-relaksasi serat otot lurik, tendon, dan artikulasi tulang lengan.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              isPlaying
                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                : 'bg-[#6B8E73] text-white hover:bg-[#4E6C54] shadow-xs'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Jeda Gerakan' : 'Putar Otomatis'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSliderVal(0);
              setSelectedPart('none');
            }}
            className="p-1.5 rounded-lg border border-[#DFE3E6] text-slate-600 hover:bg-slate-100"
            title="Reset ke Fleksi Penuh (40°)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Preset Quick Angle Buttons (40°, 90°, 175°) */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-semibold text-slate-500 self-center mr-1">Sudut Referensi:</span>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSliderVal(0);
            }}
            className={`text-xs px-3 py-1.5 rounded-lg font-bold border transition-colors ${
              elbowAngle <= 50
                ? 'bg-[#1E2C3A] text-white border-[#1E2C3A]'
                : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-white'
            }`}
          >
            1. Fleksi Penuh (40°)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSliderVal(37);
            }}
            className={`text-xs px-3 py-1.5 rounded-lg font-bold border transition-colors ${
              elbowAngle >= 82 && elbowAngle <= 98
                ? 'bg-[#1E2C3A] text-white border-[#1E2C3A]'
                : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-white'
            }`}
          >
            2. Sudut Siku (90°)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSliderVal(100);
            }}
            className={`text-xs px-3 py-1.5 rounded-lg font-bold border transition-colors ${
              elbowAngle >= 165
                ? 'bg-[#1E2C3A] text-white border-[#1E2C3A]'
                : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-white'
            }`}
          >
            3. Ekstensi Penuh (175°)
          </button>
        </div>

        <span className="text-[11px] text-slate-500 flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-[#6B8E73]" />
          Klik otot atau sendi pada gambar untuk inspeksi
        </span>
      </div>

      {/* Main Split: Anatomical Arm Canvas + Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Realistic Anatomical Bones + Muscles SVG */}
        <div className="lg:col-span-7 bg-[#F9F9F7] border border-[#DFE3E6] rounded-xl p-4 flex flex-col items-center">
          {/* Status Legend Bar */}
          <div className="flex items-center justify-between w-full text-xs font-semibold px-2 mb-2 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[#B92B27]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C93631]" /> Otot Kontraksi
              </span>
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D98E8A]" /> Otot Relaksasi
              </span>
              <span className="flex items-center gap-1.5 text-[#3B5F7D]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CBE4F0] border border-[#6BA3BE]" /> Rawan Sendi
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-[#1E2C3A] bg-white px-2.5 py-1 rounded-md border border-[#DFE3E6] shadow-2xs">
              Sudut Siku: {elbowAngle}°
            </span>
          </div>

          {/* Interactive SVG Canvas */}
          <div className="w-full bg-white rounded-xl border border-[#DFE3E6] p-2 shadow-inner">
            <svg className="w-full h-auto max-h-[365px] select-none" viewBox="0 0 430 350">
              <defs>
                {/* Realistic Ivory Bone Shading Gradient */}
                <linearGradient id="bone-ivory" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F8EBD2" />
                  <stop offset="55%" stopColor="#F1DCBA" />
                  <stop offset="100%" stopColor="#D6B98C" />
                </linearGradient>
                <linearGradient id="bone-ivory-v" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FAF0DC" />
                  <stop offset="60%" stopColor="#EDD6B0" />
                  <stop offset="100%" stopColor="#D2B484" />
                </linearGradient>

                {/* Striated Muscle Active vs Relaxed Gradients */}
                <linearGradient id="muscle-contract" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#A3201C" />
                  <stop offset="45%" stopColor="#D6413A" />
                  <stop offset="100%" stopColor="#8F1D19" />
                </linearGradient>
                <linearGradient id="muscle-relax" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C47470" />
                  <stop offset="50%" stopColor="#DF9B97" />
                  <stop offset="100%" stopColor="#B36561" />
                </linearGradient>

                {/* Pearlescent Tendon Gradient */}
                <linearGradient id="tendon-ivory" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5F3EE" />
                  <stop offset="100%" stopColor="#D8D2C7" />
                </linearGradient>

                {/* Subtle Soft Drop Shadow for Depth */}
                <filter id="anatomy-shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#1E2C3A" floodOpacity="0.14" />
                </filter>

                {/* Clip for Zoomed Elbow Inset Circle */}
                <clipPath id="elbow-zoom-clip">
                  <circle cx="352" cy="82" r="56" />
                </clipPath>
              </defs>

              {/* Soft anatomical arm silhouette backdrop */}
              <path
                d="M 80 18 Q 145 12 175 65 Q 190 120 185 180 Q 178 215 135 215 Q 92 210 82 140 Z"
                fill="#FDF3EC"
                opacity="0.55"
              />

              {/* =========================================================
                  1. SCAPULA (TULANG BELIKAT) & CLAVICLE (SELANGKA)
                 ========================================================= */}
              <g
                filter="url(#anatomy-shadow)"
                onMouseEnter={() => setHoveredPart('tulang')}
                onMouseLeave={() => setHoveredPart('none')}
                onClick={() => setSelectedPart(selectedPart === 'tulang' ? 'none' : 'tulang')}
                className="cursor-pointer"
              >
                {/* Scapula triangular plate */}
                <path
                  d="M 55 44 C 50 75, 58 118, 76 142 C 86 148, 96 130, 102 98 C 108 72, 118 62, 126 52 C 115 40, 80 34, 55 44 Z"
                  fill="url(#bone-ivory)"
                  stroke="#7D6242"
                  strokeWidth="1.6"
                />
                {/* Scapular spine ridge */}
                <path
                  d="M 58 55 Q 88 52 114 48"
                  fill="none"
                  stroke="#B5966E"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Acromion & Clavicle tip */}
                <path
                  d="M 96 34 Q 124 22 144 36 Q 146 43 134 46 Q 112 40 94 42 Z"
                  fill="url(#bone-ivory)"
                  stroke="#7D6242"
                  strokeWidth="1.5"
                />
              </g>

              {/* =========================================================
                  2. TRICEPS BRACHII (DORSAL / BELAKANG)
                 ========================================================= */}
              <g
                onMouseEnter={() => setHoveredPart('trisep')}
                onMouseLeave={() => setHoveredPart('none')}
                onClick={() => setSelectedPart(selectedPart === 'trisep' ? 'none' : 'trisep')}
                className="cursor-pointer"
              >
                {/* Upper & Lower Tendons */}
                <path
                  d={`M ${tricepsOriginX} ${tricepsOriginY} L ${tricepsBellyStartX} ${tricepsBellyStartY}`}
                  stroke="#E5DFD5"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${tricepsBellyEndX} ${tricepsBellyEndY} L ${olecranonTipX} ${olecranonTipY}`}
                  stroke="#EAE4DA"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${tricepsBellyEndX} ${tricepsBellyEndY} L ${olecranonTipX} ${olecranonTipY}`}
                  stroke="#B2A89A"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Triceps Muscle Belly */}
                <path
                  d={tricepsGeo.outline}
                  fill={tricepsActive ? 'url(#muscle-contract)' : 'url(#muscle-relax)'}
                  stroke={activeInspect === 'trisep' ? '#1E2C3A' : tricepsActive ? '#751512' : '#96504C'}
                  strokeWidth={activeInspect === 'trisep' ? '2.4' : '1.4'}
                  filter="url(#anatomy-shadow)"
                />
                {/* Muscle Fiber Striations */}
                {tricepsGeo.fibers.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke={tricepsActive ? '#F5A39E' : '#F3CFCB'}
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                ))}
              </g>

              {/* =========================================================
                  3. HUMERUS (TULANG LENGAN ATAS)
                 ========================================================= */}
              <g
                filter="url(#anatomy-shadow)"
                onMouseEnter={() => setHoveredPart('tulang')}
                onMouseLeave={() => setHoveredPart('none')}
                onClick={() => setSelectedPart(selectedPart === 'tulang' ? 'none' : 'tulang')}
                className="cursor-pointer"
              >
                {/* Humerus shaft & proximal head & distal trochlea */}
                <path
                  d="M 110 50 C 102 58, 108 74, 113 84 L 135 170 C 132 182, 134 195, 145 198 C 156 200, 166 192, 164 180 C 162 172, 156 168, 152 162 L 130 78 C 136 66, 136 52, 125 46 C 118 43, 113 46, 110 50 Z"
                  fill="url(#bone-ivory)"
                  stroke={activeInspect === 'tulang' ? '#D96B5B' : '#7D6242'}
                  strokeWidth={activeInspect === 'tulang' ? '2.2' : '1.6'}
                />
                {/* Hyaline Cartilage on Shoulder Head & Elbow Trochlea */}
                <path
                  d="M 110 50 C 105 56, 107 65, 112 70"
                  fill="none"
                  stroke="#99CBE0"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="151" cy="187" r="9.5" fill="#D5ECF5" stroke="#6BA3BE" strokeWidth="1.2" />
              </g>

              {/* =========================================================
                  4. DYNAMIC ROTATING FOREARM (RADIUS, ULNA & HAND SKELETON)
                 ========================================================= */}
              <g
                transform={`translate(${pivotX}, ${pivotY}) rotate(${forearmAngleDeg})`}
                filter="url(#anatomy-shadow)"
                onMouseEnter={() => setHoveredPart('tulang')}
                onMouseLeave={() => setHoveredPart('none')}
                onClick={() => setSelectedPart(selectedPart === 'tulang' ? 'none' : 'tulang')}
                className="cursor-pointer"
              >
                {/* Soft forearm flesh contour */}
                <path
                  d="M -18 -14 Q 40 -22 108 -10 L 146 -12 Q 162 -6 158 10 Q 146 18 112 12 Q 45 20 -20 14 Z"
                  fill="#FDF3EC"
                  opacity="0.45"
                />

                {/* ULNA (Bottom/Posterior bone with Olecranon hook gripping trochlea) */}
                <path
                  d="M -18 3 C -21 10, -10 14, 2 11 L 106 8 C 112 8, 114 3, 110 1 L 8 2 C 3 -4, -5 -6, -9 -1 C -7 4, -10 6, -15 3 Z"
                  fill="url(#bone-ivory-v)"
                  stroke={activeInspect === 'tulang' ? '#D96B5B' : '#7D6242'}
                  strokeWidth="1.5"
                />

                {/* RADIUS (Top/Anterior bone, widens distally toward wrist) */}
                <path
                  d="M 7 -8 C 3 -8, 2 -2, 8 -1 L 34 -4 C 38 -6, 42 -6, 46 -4 L 108 -2 C 114 -1, 116 -9, 109 -10 L 42 -9 L 12 -8 Z"
                  fill="url(#bone-ivory-v)"
                  stroke={activeInspect === 'tulang' ? '#D96B5B' : '#7D6242'}
                  strokeWidth="1.5"
                />
                {/* Radial tuberosity bump (Biceps attachment) */}
                <ellipse cx="38" cy="-7" rx="4.5" ry="2.5" fill="#E6C99E" stroke="#7D6242" strokeWidth="1" />

                {/* CARPALS, METACARPALS & FIST PHALANGES */}
                <g transform="translate(113, -4)">
                  {/* Carpals cluster */}
                  <ellipse cx="5" cy="1" rx="5.5" ry="7.5" fill="url(#bone-ivory)" stroke="#7D6242" strokeWidth="1.3" />
                  {/* Metacarpals */}
                  <rect x="10" y="-7" width="16" height="4" rx="2" fill="url(#bone-ivory)" stroke="#7D6242" strokeWidth="1.1" />
                  <rect x="10" y="-2" width="18" height="4" rx="2" fill="url(#bone-ivory)" stroke="#7D6242" strokeWidth="1.1" />
                  <rect x="10" y="3" width="16" height="4" rx="2" fill="url(#bone-ivory)" stroke="#7D6242" strokeWidth="1.1" />
                  {/* Curled Fingers (Phalanges) */}
                  <path
                    d="M 27 -7 C 35 -7, 38 -2, 34 3 C 30 6, 26 4, 27 0"
                    fill="url(#bone-ivory)"
                    stroke="#7D6242"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 28 -1 C 37 -1, 40 5, 35 9 C 30 11, 26 8, 27 5"
                    fill="url(#bone-ivory)"
                    stroke="#7D6242"
                    strokeWidth="1.2"
                  />
                  {/* Thumb */}
                  <path
                    d="M 10 -8 Q 18 -14 25 -10 Q 26 -6 19 -5 Z"
                    fill="url(#bone-ivory)"
                    stroke="#7D6242"
                    strokeWidth="1.1"
                  />
                </g>
              </g>

              {/* =========================================================
                  5. BICEPS BRACHII (VENTRAL / DEPAN - OVER HUMERUS)
                 ========================================================= */}
              <g
                onMouseEnter={() => setHoveredPart('bisep')}
                onMouseLeave={() => setHoveredPart('none')}
                onClick={() => setSelectedPart(selectedPart === 'bisep' ? 'none' : 'bisep')}
                className="cursor-pointer"
              >
                {/* Proximal Tendon (from Scapula coracoid) */}
                <path
                  d={`M ${bicepsOriginX} ${bicepsOriginY} L ${bicepsBellyStartX} ${bicepsBellyStartY}`}
                  stroke="#ECE7DD"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                {/* Distal Tendon (inserts dynamically into rotating Radial Tuberosity) */}
                <path
                  d={`M ${bicepsBellyEndX} ${bicepsBellyEndY} L ${bicepsTendonEndX} ${bicepsTendonEndY}`}
                  stroke="#F1ECE3"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${bicepsBellyEndX} ${bicepsBellyEndY} L ${bicepsTendonEndX} ${bicepsTendonEndY}`}
                  stroke="#ADA395"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Biceps Muscle Belly */}
                <path
                  d={bicepsGeo.outline}
                  fill={bicepsActive ? 'url(#muscle-contract)' : 'url(#muscle-relax)'}
                  stroke={activeInspect === 'bisep' ? '#1E2C3A' : bicepsActive ? '#751512' : '#96504C'}
                  strokeWidth={activeInspect === 'bisep' ? '2.4' : '1.4'}
                  filter="url(#anatomy-shadow)"
                />
                {/* Muscle Fiber Striations */}
                {bicepsGeo.fibers.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke={bicepsActive ? '#F5A39E' : '#F3CFCB'}
                    strokeWidth="0.95"
                    strokeOpacity="0.7"
                  />
                ))}
              </g>

              {/* =========================================================
                  6. SENDI SIKU JOINT HIGHLIGHT RING & ANGLE ARC
                 ========================================================= */}
              <g
                onMouseEnter={() => setHoveredPart('sendi')}
                onMouseLeave={() => setHoveredPart('none')}
                onClick={() => setSelectedPart(selectedPart === 'sendi' ? 'none' : 'sendi')}
                className="cursor-pointer"
              >
                {/* Angle Arc Indicator */}
                <path
                  d={`M ${arcStartX.toFixed(1)} ${arcStartY.toFixed(1)} A 30 30 0 ${elbowAngle > 180 ? 1 : 0} 1 ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`}
                  fill="none"
                  stroke="#4E6C54"
                  strokeWidth="1.8"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={pivotX}
                  cy={pivotY}
                  r="14"
                  fill="none"
                  stroke={activeInspect === 'sendi' ? '#D96B5B' : '#4E6C54'}
                  strokeWidth={activeInspect === 'sendi' ? '2.2' : '1.4'}
                  strokeDasharray="3 2"
                />
              </g>

              {/* =========================================================
                  7. ANATOMICAL LABELS WITH POINTER LINES
                 ========================================================= */}
              <g className="pointer-events-none" fontSize="9.5" fontWeight="bold">
                {/* Otot Bisep Label */}
                <line x1="168" y1="125" x2="205" y2="115" stroke="#475569" strokeWidth="1" />
                <rect x="205" y="103" width="70" height="22" rx="5" fill={bicepsActive ? '#FEE2E2' : '#F8FAFC'} stroke={bicepsActive ? '#DC2626' : '#CBD5E1'} />
                <text x="240" y="117" textAnchor="middle" fill={bicepsActive ? '#991B1B' : '#475569'}>
                  Otot Bisep
                </text>

                {/* Otot Trisep Label */}
                <line x1="94" y1="130" x2="68" y2="130" stroke="#475569" strokeWidth="1" />
                <rect x="8" y="119" width="62" height="22" rx="5" fill={tricepsActive ? '#FEE2E2' : '#F8FAFC'} stroke={tricepsActive ? '#DC2626' : '#CBD5E1'} />
                <text x="39" y="133" textAnchor="middle" fill={tricepsActive ? '#991B1B' : '#475569'}>
                  Otot Trisep
                </text>

                {/* Sendi Siku Label */}
                <line x1={pivotX - 10} y1={pivotY + 12} x2="96" y2="235" stroke="#475569" strokeWidth="1" />
                <rect x="36" y="227" width="66" height="22" rx="5" fill="#EBF2EC" stroke="#6B8E73" />
                <text x="69" y="241" textAnchor="middle" fill="#1E2C3A">
                  Sendi Siku
                </text>

                {/* Humerus Label */}
                <text x="128" y="28" textAnchor="middle" fill="#64748B" fontSize="8.5">
                  Skapula & Humerus
                </text>
              </g>

              {/* =========================================================
                  8. ZOOMED-IN SENDI SIKU INSET LENS (LIVE ARTICULATION)
                 ========================================================= */}
              <g>
                {/* Connector dotted line from elbow pivot to zoom circle */}
                <line
                  x1={pivotX + 12}
                  y1={pivotY - 8}
                  x2="306"
                  y2="112"
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />

                {/* Circle lens background */}
                <circle cx="352" cy="82" r="57" fill="#FDF7F2" stroke="#1E2C3A" strokeWidth="2.2" filter="url(#anatomy-shadow)" />

                {/* Clipped Zoomed Live Joint View (1.95x magnification centered at elbow pivot) */}
                <g clipPath="url(#elbow-zoom-clip)">
                  <g transform={`translate(${352 - pivotX * 1.95}, ${82 - pivotY * 1.95}) scale(1.95)`}>
                    {/* Distal Humerus Trochlea */}
                    <path
                      d="M 134 150 L 146 184 C 142 194, 152 200, 161 193 C 165 186, 158 175, 154 164 L 146 146 Z"
                      fill="url(#bone-ivory)"
                      stroke="#7D6242"
                      strokeWidth="1.4"
                    />
                    {/* Hyaline Cartilage Cushion + Synovial Fluid Pocket */}
                    <circle cx="151" cy="187" r="10.5" fill="#CBE7F3" stroke="#5E9BB8" strokeWidth="1" />

                    {/* Rotating Proximal Radius & Ulna + Olecranon inside Lens */}
                    <g transform={`translate(${pivotX}, ${pivotY}) rotate(${forearmAngleDeg})`}>
                      {/* Ulna + Olecranon hook */}
                      <path
                        d="M -18 3 C -21 10, -10 14, 2 11 L 45 8 L 45 2 L 8 2 C 3 -4, -5 -6, -9 -1 C -7 4, -10 6, -15 3 Z"
                        fill="url(#bone-ivory-v)"
                        stroke="#7D6242"
                        strokeWidth="1.3"
                      />
                      {/* Radius head */}
                      <path
                        d="M 7 -8 C 3 -8, 2 -2, 8 -1 L 45 -3 L 45 -9 L 12 -8 Z"
                        fill="url(#bone-ivory-v)"
                        stroke="#7D6242"
                        strokeWidth="1.3"
                      />
                    </g>

                    {/* Live Triceps & Biceps Tendons inside Lens */}
                    <path
                      d={`M ${tricepsBellyEndX} ${tricepsBellyEndY} L ${olecranonTipX} ${olecranonTipY}`}
                      stroke="#EAE4DA"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${bicepsBellyEndX} ${bicepsBellyEndY} L ${bicepsTendonEndX} ${bicepsTendonEndY}`}
                      stroke="#EAE4DA"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </g>
                </g>

                {/* Lens badge caption */}
                <rect x="307" y="135" width="90" height="19" rx="9.5" fill="#1E2C3A" />
                <text x="352" y="147.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">
                  Perbesaran Sendi Siku
                </text>
              </g>
            </svg>
          </div>

          {/* Interactive Range Slider */}
          <div className="w-full mt-3 px-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
              <span>Menekuk (Fleksi 40°)</span>
              <span className="text-[#4E6C54]">{motionType}</span>
              <span>Melurus (Ekstensi 175°)</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={Math.round(sliderVal)}
              onChange={(e) => {
                setIsPlaying(false);
                setSliderVal(Number(e.target.value));
              }}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#6B8E73]"
            />
          </div>
        </div>

        {/* Right: Real-time Telemetry & Bio-Analysis */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-4 rounded-xl border border-[#DFE3E6] bg-white shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Kondisi Kinematika & Otot
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EBF2EC] text-[#4E6C54]">
                {motionType}
              </span>
            </div>

            {/* Muscle Telemetry Cards */}
            <div className="space-y-2.5 mt-3 text-xs">
              {/* Bisep Card */}
              <div
                onClick={() => setSelectedPart(selectedPart === 'bisep' ? 'none' : 'bisep')}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  activeInspect === 'bisep'
                    ? 'ring-2 ring-[#1E2C3A] '
                    : ''
                }${
                  bicepsActive
                    ? 'bg-red-50/80 border-red-300 text-red-950 font-medium'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${bicepsActive ? 'bg-[#C93631]' : 'bg-slate-400'}`} />
                    Otot Bisep (Sisi Ventral / Depan)
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      bicepsActive ? 'bg-red-200 text-red-900' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {bicepsActive ? 'Kontraksi (Aktif)' : 'Relaksasi'}
                  </span>
                </div>
                <p className="leading-snug text-[11px]">{bicepsStatus}</p>
              </div>

              {/* Trisep Card */}
              <div
                onClick={() => setSelectedPart(selectedPart === 'trisep' ? 'none' : 'trisep')}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  activeInspect === 'trisep'
                    ? 'ring-2 ring-[#1E2C3A] '
                    : ''
                }${
                  tricepsActive
                    ? 'bg-red-50/80 border-red-300 text-red-950 font-medium'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${tricepsActive ? 'bg-[#C93631]' : 'bg-slate-400'}`} />
                    Otot Trisep (Sisi Dorsal / Belakang)
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      tricepsActive ? 'bg-red-200 text-red-900' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tricepsActive ? 'Kontraksi (Aktif)' : 'Relaksasi'}
                  </span>
                </div>
                <p className="leading-snug text-[11px]">{tricepsStatus}</p>
              </div>

              {/* Joint & Bone Detail Card */}
              <div
                onClick={() => setSelectedPart(selectedPart === 'sendi' ? 'none' : 'sendi')}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  activeInspect === 'sendi' || activeInspect === 'tulang'
                    ? 'bg-[#EBF2EC] border-[#6B8E73] ring-1 ring-[#6B8E73]'
                    : 'bg-[#F9F9F7] border-[#DFE3E6]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#1E2C3A] flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 text-[#4E6C54]" />
                    Artikulasi Sendi Engsel & Tendon
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#4E6C54] border border-[#6B8E73]/30">
                    1 Poros (Ginglymus)
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Troklea tulang <strong>humerus</strong> bersendi dengan takik tulang <strong>ulna</strong> dan kepala <strong>radius</strong>. Dilapisi tulang rawan hialin biru muda serta pelumas sinovial agar bebas gesekan.
                </p>
              </div>
            </div>

            {/* Pedagogical Principle */}
            <div className="mt-3 p-2.5 bg-[#F9F9F7] rounded-lg border border-[#DFE3E6] text-[11px] text-slate-600 leading-relaxed">
              <strong className="text-[#1E2C3A] block mb-0.5">Prinsip Mekanika Otot Antagonis:</strong>
              Serat otot rangka hanya mampu <em>memendek untuk menarik tulang</em> melalui tendon, tidak bisa mendorong. Oleh karena itu, gerakan menekuk (<strong>fleksi</strong>) dan meluruskan (<strong>ekstensi</strong>) memerlukan kerja berlawanan antara otot bisep dan trisep.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
