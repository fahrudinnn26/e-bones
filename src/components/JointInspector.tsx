import React, { useState, useEffect } from 'react';
import { JOINTS_DATA } from '../data/labData';
import { JointData } from '../types';
import { Compass, Move, MapPin, Play, Pause } from 'lucide-react';

export const JointInspector: React.FC = () => {
  const [selectedJoint, setSelectedJoint] = useState<JointData>(JOINTS_DATA[0]);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const [phase, setPhase] = useState<number>(0);

  // Smooth continuous biomechanical phase loop
  useEffect(() => {
    if (!isAnimating) return;

    let animId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setPhase(prev => (prev + dt * 1.85) % (Math.PI * 2));
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isAnimating]);

  const s = Math.sin(phase);
  const c = Math.cos(phase);

  return (
    <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#1E2C3A] flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#6B8E73]" />
            Inspektur Anatomi Tulang & Sambungan Sendi Gerak (Diartrosis)
          </h3>
          <p className="text-xs text-slate-500">
            Amati bentuk anatomis kedua tulang yang bertemu, rongga cairan sinovial, tulang rawan hialin, dan ligamen pengikat sendi.
          </p>
        </div>

        {/* Animation toggle */}
        <button
          type="button"
          onClick={() => setIsAnimating(!isAnimating)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
            isAnimating
              ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              : 'border-[#6B8E73] bg-[#EBF2EC] text-[#4E6C54] hover:bg-[#6B8E73] hover:text-white'
          }`}
        >
          {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {isAnimating ? 'Jeda Gerak Sendi' : 'Putar Gerak Sendi'}
        </button>
      </div>

      {/* Joint Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-thin">
        {JOINTS_DATA.map(joint => {
          const isActive = selectedJoint.id === joint.id;
          return (
            <button
              key={joint.id}
              type="button"
              onClick={() => setSelectedJoint(joint)}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all border flex items-center gap-2 ${
                isActive
                  ? 'bg-[#4E6C54] text-white border-[#4E6C54] shadow-xs'
                  : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:border-[#6B8E73] hover:bg-white'
              }`}
            >
              <Move className="w-3.5 h-3.5" />
              {joint.name}
            </button>
          );
        })}
      </div>

      {/* Visualizer & Details Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left: Realistic Anatomical Bone & Joint Connection SVG */}
        <div className="md:col-span-5 bg-[#F9F9F7] border border-[#DFE3E6] rounded-xl p-4 flex flex-col items-center justify-center">
          {/* Anatomy Legend */}
          <div className="flex items-center justify-center gap-3 text-[10px] font-semibold text-slate-600 mb-2 flex-wrap">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F1DCBA] border border-[#7D6242]" /> Tulang Keras
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#9FD2E8] border border-[#5E9BB8]" /> Rawan & Sinovial
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5DDD0] border border-[#8E8272]" /> Ligamen & Kapsul
            </span>
          </div>

          <div className="w-full bg-white rounded-xl border border-[#DFE3E6] p-2 shadow-inner flex items-center justify-center">
            <svg className="w-full max-w-[300px] h-[250px] select-none" viewBox="0 0 260 220">
              <defs>
                <linearGradient id="joint-bone" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FAF0DC" />
                  <stop offset="55%" stopColor="#EED8B4" />
                  <stop offset="100%" stopColor="#D3B586" />
                </linearGradient>
                <linearGradient id="joint-bone-v" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FAF0DC" />
                  <stop offset="55%" stopColor="#EED8B4" />
                  <stop offset="100%" stopColor="#D3B586" />
                </linearGradient>
                <radialGradient id="spongy-bone" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E2BC94" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#EED8B4" stopOpacity="0" />
                </radialGradient>
                <filter id="joint-shadow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#1E2C3A" floodOpacity="0.14" />
                </filter>
              </defs>

              {/* =======================================================
                  1. SENDI PELURU (Tulang Panggul Asetabulum & Femur)
                 ======================================================= */}
              {selectedJoint.id === 'peluru' && (
                <g>
                  {/* Kapsul Sendi & Cairan Sinovial Background */}
                  <ellipse cx="105" cy="86" rx="44" ry="38" fill="#E6F5FC" stroke="#9E9280" strokeWidth="2.5" strokeDasharray="4 2" />

                  {/* Tulang Panggul (Ilium / Asetabulum Socket) */}
                  <g filter="url(#joint-shadow)">
                    <path
                      d="M 42 20 C 32 42, 34 78, 48 106 C 58 122, 82 128, 96 118 C 102 110, 88 102, 80 94 C 66 80, 68 56, 86 48 C 98 44, 114 52, 124 44 C 132 36, 120 18, 94 14 C 68 10, 50 12, 42 20 Z"
                      fill="url(#joint-bone)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    {/* Mangkuk Rawan Hialin Asetabulum */}
                    <path
                      d="M 86 50 C 66 60, 66 94, 88 106"
                      fill="none"
                      stroke="#7CC3DF"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Tulang Paha (Femur: Kepala bulat, Leher, Trokanter, Batang) */}
                  <g
                    transform={`translate(${c * 2}, ${s * 1.5}) rotate(${s * 24} 98 78)`}
                    filter="url(#joint-shadow)"
                  >
                    {/* Kepala Sendi Bulat (Caput Femoris) + Rawan Hialin */}
                    <circle cx="98" cy="78" r="23" fill="#CBE7F3" stroke="#5E9BB8" strokeWidth="1.3" />
                    <circle cx="99" cy="78" r="20" fill="url(#joint-bone)" stroke="#7D6242" strokeWidth="1.5" />
                    <circle cx="99" cy="78" r="14" fill="url(#spongy-bone)" />

                    {/* Leher & Trokanter Mayor + Batang Femur */}
                    <path
                      d="M 114 68 L 138 78 C 148 72, 158 78, 156 96 L 154 185 C 154 192, 130 192, 130 185 L 130 112 L 106 94 Z"
                      fill="url(#joint-bone)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                  </g>

                  {/* Ligamen Iliofemoral Penstabil Sambungan */}
                  <path
                    d={`M 68 38 Q 92 48 ${128 + c * 3} 74`}
                    fill="none"
                    stroke="#E5DDD0"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M 68 38 Q 92 48 ${128 + c * 3} 74`}
                    fill="none"
                    stroke="#8E8272"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />

                  {/* Label Anatomi */}
                  <g fontSize="8.5" fontWeight="bold" className="pointer-events-none">
                    <text x="54" y="28" textAnchor="middle" fill="#5A452B">Asetabulum</text>
                    <text x="142" y="160" textAnchor="middle" fill="#5A452B">Femur</text>
                    <rect x="166" y="38" width="84" height="20" rx="5" fill="#E0F2FE" stroke="#7CC3DF" />
                    <text x="208" y="51" textAnchor="middle" fill="#0369A1">Rawan & Sinovial</text>
                    <line x1="115" y1="62" x2="166" y2="48" stroke="#7CC3DF" strokeWidth="1" />
                  </g>

                  {/* Panah 3 Poros */}
                  <ellipse cx="142" cy="196" rx="34" ry="7" fill="none" stroke="#4E6C54" strokeWidth="1.4" strokeDasharray="3 2" />
                  <text x="130" y="213" textAnchor="middle" fontSize="10" fill="#4E6C54" fontWeight="bold">
                    Bebas 3 Poros (Rotasi & Ayun Segala Arah)
                  </text>
                </g>
              )}

              {/* =======================================================
                  2. SENDI ENGSEL (Humerus - Troklea - Ulna & Radius)
                 ======================================================= */}
              {selectedJoint.id === 'engsel' && (
                <g>
                  {/* Kapsul Sendi Sinovial */}
                  <circle cx="96" cy="112" r="28" fill="#E6F5FC" stroke="#9E9280" strokeWidth="2.5" strokeDasharray="4 2" />

                  {/* Tulang Humerus (Kondilus & Troklea) */}
                  <g filter="url(#joint-shadow)">
                    <path
                      d="M 80 14 L 82 88 C 72 98, 72 122, 95 124 C 116 124, 118 100, 108 88 L 110 14 Z"
                      fill="url(#joint-bone)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    <circle cx="96" cy="110" r="14" fill="#CBE7F3" stroke="#5E9BB8" strokeWidth="1.3" />
                    <circle cx="96" cy="110" r="9" fill="url(#joint-bone)" stroke="#7D6242" strokeWidth="1.2" />
                  </g>

                  {/* Lengan Bawah (Ulna dengan Takik Troklearis & Olekranon + Radius) */}
                  {(() => {
                    const deg = -24 + s * 30;
                    return (
                      <g transform={`translate(96, 110) rotate(${deg})`} filter="url(#joint-shadow)">
                        {/* Tulang Ulna & Kait Olekranon */}
                        <path
                          d="M -22 3 C -26 14, -12 20, 4 15 L 122 14 C 128 13, 128 5, 122 4 L 12 4 C 8 -8, -4 -10, -10 -2 C -6 4, -12 8, -19 3 Z"
                          fill="url(#joint-bone-v)"
                          stroke="#7D6242"
                          strokeWidth="1.6"
                        />
                        {/* Rawan Hialin di Takik Ulna */}
                        <path
                          d="M -6 1 C -2 9, 8 9, 12 3"
                          fill="none"
                          stroke="#7CC3DF"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        {/* Tulang Radius */}
                        <path
                          d="M 10 -12 C 4 -12, 4 -3, 11 -2 L 122 -1 C 128 -1, 128 -11, 122 -12 Z"
                          fill="url(#joint-bone-v)"
                          stroke="#7D6242"
                          strokeWidth="1.5"
                        />
                        <text x="72" y="-16" fontSize="8.5" fontWeight="bold" fill="#5A452B" textAnchor="middle">
                          Radius
                        </text>
                        <text x="72" y="25" fontSize="8.5" fontWeight="bold" fill="#5A452B" textAnchor="middle">
                          Ulna & Olekranon
                        </text>
                      </g>
                    );
                  })()}

                  {/* Ligamen Kolateral Pengikat 1 Bidang */}
                  <path d="M 80 98 L 84 124" stroke="#E5DDD0" strokeWidth="4.5" strokeLinecap="round" />
                  <path d="M 110 98 L 106 124" stroke="#E5DDD0" strokeWidth="4.5" strokeLinecap="round" />
                  <path d="M 80 98 L 84 124 M 110 98 L 106 124" stroke="#8E8272" strokeWidth="1.1" strokeDasharray="2 2" />

                  <text x="52" y="45" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#5A452B">Humerus</text>
                  <line x1="69" y1="45" x2="82" y2="45" stroke="#7D6242" strokeWidth="1" />

                  {/* Panah 1 Arah */}
                  <path d="M 185 52 A 76 76 0 0 1 198 118" fill="none" stroke="#4E6C54" strokeWidth="2" strokeDasharray="3 3" />
                  <polygon points="194,116 202,116 198,124" fill="#4E6C54" />
                  <polygon points="182,55 186,47 190,55" fill="#4E6C54" />

                  <text x="130" y="213" textAnchor="middle" fontSize="10" fill="#4E6C54" fontWeight="bold">
                    1 Arah Engsel (Fleksi ↔ Ekstensi)
                  </text>
                </g>
              )}

              {/* =======================================================
                  3. SENDI PUTAR (Vertebra Atlas C1 & Aksis C2 / Dens)
                 ======================================================= */}
              {selectedJoint.id === 'putar' && (
                <g>
                  {/* Tulang Aksis (C2) dengan Pasak Dens */}
                  <g filter="url(#joint-shadow)">
                    <path
                      d="M 76 168 L 76 116 C 76 104, 108 102, 114 88 L 116 48 C 116 34, 144 34, 144 48 L 146 88 C 152 102, 184 104, 184 116 L 184 168 C 158 176, 102 176, 76 168 Z"
                      fill="url(#joint-bone)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    {/* Sayap lateral Aksis C2 */}
                    <path d="M 76 126 L 52 134 C 46 138, 50 148, 58 148 L 76 144 Z" fill="url(#joint-bone)" stroke="#7D6242" strokeWidth="1.4" />
                    <path d="M 184 126 L 208 134 C 214 138, 210 148, 202 148 L 184 144 Z" fill="url(#joint-bone)" stroke="#7D6242" strokeWidth="1.4" />

                    {/* Rawan Hialin melapisi pasak Dens & Faset C2 */}
                    <rect x="115" y="40" width="30" height="44" rx="14" fill="#CBE7F3" fillOpacity="0.65" stroke="#5E9BB8" strokeWidth="1.3" />
                    <ellipse cx="94" cy="108" rx="14" ry="5" fill="#9FD2E8" stroke="#5E9BB8" strokeWidth="1" />
                    <ellipse cx="166" cy="108" rx="14" ry="5" fill="#9FD2E8" stroke="#5E9BB8" strokeWidth="1" />
                  </g>

                  {/* Tulang Cincin Atlas (C1) & Ligamen Transversum Berputar Kiri-Kanan */}
                  <g transform={`translate(${s * 16}, 0)`} filter="url(#joint-shadow)">
                    {/* Lengkung Tulang Atlas C1 dengan Massa Lateral & Sayap */}
                    <path
                      d="M 60 80 C 60 62, 100 58, 130 58 C 160 58, 200 62, 200 80 C 200 96, 165 102, 130 102 C 95 102, 60 96, 60 80 Z M 88 80 C 88 88, 108 91, 130 91 C 152 91, 172 88, 172 80 C 172 72, 152 69, 130 69 C 108 69, 88 72, 88 80 Z"
                      fill="url(#joint-bone-v)"
                      fillRule="evenodd"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    {/* Sayap lateral Atlas */}
                    <path d="M 62 74 L 38 78 C 32 82, 36 90, 44 90 L 64 88 Z" fill="url(#joint-bone)" stroke="#7D6242" strokeWidth="1.4" />
                    <path d="M 198 74 L 222 78 C 228 82, 224 90, 216 90 L 196 88 Z" fill="url(#joint-bone)" stroke="#7D6242" strokeWidth="1.4" />

                    {/* Ligamen Transversum Atlas Mengikat Dens */}
                    <path d="M 96 78 Q 130 94 164 78" fill="none" stroke="#E5DDD0" strokeWidth="6" strokeLinecap="round" />
                    <path d="M 96 78 Q 130 94 164 78" fill="none" stroke="#8E8272" strokeWidth="1.2" strokeDasharray="2 2" />
                  </g>

                  {/* Label Anatomi */}
                  <g fontSize="8.5" fontWeight="bold" className="pointer-events-none">
                    <text x="130" y="148" textAnchor="middle" fill="#5A452B">Tulang Aksis (C2) & Pasak Dens</text>
                    <text x="130" y="28" textAnchor="middle" fill="#5A452B">Cincin Tulang Atlas (C1)</text>
                  </g>

                  {/* Panah Rotasi */}
                  <path d="M 75 40 A 62 16 0 0 1 185 40" fill="none" stroke="#4E6C54" strokeWidth="2" strokeDasharray="3 3" />
                  <polygon points="183,36 192,42 181,44" fill="#4E6C54" />
                  <polygon points="77,36 68,42 79,44" fill="#4E6C54" />

                  <text x="130" y="213" textAnchor="middle" fontSize="10" fill="#4E6C54" fontWeight="bold">
                    Rotasi 1 Sumbu Poros (Gerak Menggeleng)
                  </text>
                </g>
              )}

              {/* =======================================================
                  4. SENDI PELANA (Tulang Karpal Trapezium & Metakarpal 1)
                 ======================================================= */}
              {selectedJoint.id === 'pelana' && (
                <g>
                  {/* Kapsul Sendi Karpometakarpal */}
                  <ellipse cx="130" cy="116" rx="54" ry="26" fill="#E6F5FC" stroke="#9E9280" strokeWidth="2.5" strokeDasharray="4 2" />

                  {/* Tulang Karpal Trapezium (Dasar Pelana) */}
                  <g filter="url(#joint-shadow)">
                    <path
                      d="M 74 124 C 102 146, 158 146, 186 124 L 180 166 C 154 180, 106 180, 80 166 Z"
                      fill="url(#joint-bone-v)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M 80 123 C 106 143, 154 143, 180 123"
                      fill="none"
                      stroke="#7CC3DF"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Tulang Metakarpal I Ibu Jari (Berayun 2 Poros) */}
                  <g transform={`translate(${c * 5}, 0) rotate(${s * 22} 130 122)`} filter="url(#joint-shadow)">
                    {/* Metakarpal I */}
                    <path
                      d="M 84 106 C 108 128, 152 128, 176 106 L 154 84 C 145 72, 146 50, 148 32 C 138 26, 122 26, 112 32 C 114 50, 115 72, 106 84 Z"
                      fill="url(#joint-bone)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    {/* Rawan Hialin permukaan pelana atas */}
                    <path
                      d="M 88 107 C 110 126, 150 126, 172 107"
                      fill="none"
                      stroke="#9FD2E8"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    {/* Pangkal Falang Proksimal Ibu Jari di ujung atas */}
                    <path
                      d="M 114 26 C 122 18, 138 18, 146 26 L 143 6 L 117 6 Z"
                      fill="url(#joint-bone)"
                      stroke="#7D6242"
                      strokeWidth="1.4"
                    />
                    <text x="130" y="68" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#5A452B">
                      Metakarpal I
                    </text>
                  </g>

                  {/* Ligamen Samping Pelana */}
                  <path d={`M 82 142 Q 70 116 ${96 + s * 10} 96`} fill="none" stroke="#E5DDD0" strokeWidth="5.5" strokeLinecap="round" />
                  <path d={`M 178 142 Q 190 116 ${164 + s * 10} 96`} fill="none" stroke="#E5DDD0" strokeWidth="5.5" strokeLinecap="round" />
                  <path d={`M 82 142 Q 70 116 ${96 + s * 10} 96 M 178 142 Q 190 116 ${164 + s * 10} 96`} fill="none" stroke="#8E8272" strokeWidth="1" strokeDasharray="2 2" />

                  <text x="130" y="159" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#5A452B">
                    Tulang Trapezium (Karpal)
                  </text>

                  <text x="130" y="213" textAnchor="middle" fontSize="10" fill="#4E6C54" fontWeight="bold">
                    2 Arah Timbal Balik (Oposisi Ibu Jari)
                  </text>
                </g>
              )}

              {/* =======================================================
                  5. SENDI GESER (Tulang Karpal / Tarsal Pergelangan)
                 ======================================================= */}
              {selectedJoint.id === 'geser' && (
                <g>
                  {/* Kapsul Sendi Interkarpal */}
                  <rect x="46" y="42" width="168" height="120" rx="20" fill="#E6F5FC" fillOpacity="0.65" stroke="#9E9280" strokeWidth="2" strokeDasharray="4 2" />

                  {/* Tulang Pendek Bawah (Karpal / Tarsal Bawah) */}
                  <g filter="url(#joint-shadow)">
                    <path
                      d="M 52 118 C 50 104, 62 98, 84 96 L 178 86 C 198 84, 208 94, 206 112 L 200 144 C 198 158, 180 162, 154 162 L 76 166 C 58 166, 52 152, 52 118 Z"
                      fill="url(#joint-bone-v)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    {/* Rawan Hialin dataran geser bawah */}
                    <line x1="68" y1="97" x2="192" y2="85" stroke="#7CC3DF" strokeWidth="6" strokeLinecap="round" />
                    <text x="130" y="135" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#5A452B">
                      Tulang Karpal / Tarsal Bawah
                    </text>
                  </g>

                  {/* Tulang Pendek Atas Bergeser Datar */}
                  <g transform={`translate(${s * 16}, ${-s * 1.5})`} filter="url(#joint-shadow)">
                    <path
                      d="M 56 64 C 58 46, 72 38, 96 36 L 170 30 C 192 28, 202 40, 200 56 L 194 78 C 192 86, 176 88, 156 90 L 78 97 C 60 98, 54 88, 56 64 Z"
                      fill="url(#joint-bone)"
                      stroke="#7D6242"
                      strokeWidth="1.6"
                    />
                    <line x1="70" y1="94" x2="186" y2="83" stroke="#9FD2E8" strokeWidth="5" strokeLinecap="round" />
                    <text x="130" y="65" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#5A452B">
                      Tulang Karpal / Tarsal Atas
                    </text>
                  </g>

                  {/* Ligamen Interkarpal Dorsal & Palmar */}
                  <path d={`M 62 128 Q 48 96 ${64 + s * 16} 66`} fill="none" stroke="#E5DDD0" strokeWidth="5.5" strokeLinecap="round" />
                  <path d={`M 196 118 Q 210 88 ${194 + s * 16} 58`} fill="none" stroke="#E5DDD0" strokeWidth="5.5" strokeLinecap="round" />
                  <path d={`M 62 128 Q 48 96 ${64 + s * 16} 66 M 196 118 Q 210 88 ${194 + s * 16} 58`} fill="none" stroke="#8E8272" strokeWidth="1" strokeDasharray="2 2" />

                  {/* Panah Geser Datar */}
                  <line x1="88" y1="18" x2="172" y2="11" stroke="#4E6C54" strokeWidth="2" strokeDasharray="3 3" />
                  <polygon points="170,7 179,10 171,15" fill="#4E6C54" />
                  <polygon points="90,14 81,19 91,22" fill="#4E6C54" />

                  <text x="130" y="213" textAnchor="middle" fontSize="10" fill="#4E6C54" fontWeight="bold">
                    Pergeseran Mikro Datar (Non-Aksial)
                  </text>
                </g>
              )}
            </svg>
          </div>

          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-2.5">
            Mekanisme: {selectedJoint.movementAxis}
          </span>
        </div>

        {/* Right: Technical Explanation */}
        <div className="md:col-span-7 space-y-3.5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold bg-[#EBF2EC] text-[#4E6C54] px-2 py-0.5 rounded">
                Diartrosis (Sendi Gerak Bebas)
              </span>
              <span className="text-xs font-mono text-slate-500">{selectedJoint.latinName}</span>
            </div>
            <h4 className="text-xl font-bold text-[#1E2C3A]">{selectedJoint.name}</h4>
          </div>

          <div className="p-3 rounded-lg bg-[#F9F9F7] border border-[#DFE3E6] text-xs">
            <strong className="text-slate-800 block mb-1">Pola & Arah Pergerakan:</strong>
            <p className="text-[#4E6C54] font-semibold">{selectedJoint.direction}</p>
          </div>

          <div className="text-xs space-y-2 leading-relaxed text-slate-700">
            <p>
              <strong className="text-slate-900">Deskripsi Anatomi:</strong> {selectedJoint.anatomyDescription}
            </p>
            <p>
              <strong className="text-slate-900">Analogi Kehidupan Nyata:</strong> {selectedJoint.analogDescription}
            </p>
          </div>

          {/* Locations on human body */}
          <div className="p-3.5 rounded-lg bg-white border border-[#6B8E73]/40 shadow-2xs">
            <h5 className="text-xs font-bold text-[#1E2C3A] mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#6B8E73]" />
              Lokasi pada Tubuh Manusia:
            </h5>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {selectedJoint.locations.map((loc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B8E73] mt-1.5 flex-shrink-0" />
                  <span>{loc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
