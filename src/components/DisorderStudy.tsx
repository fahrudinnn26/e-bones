import React, { useState } from 'react';
import { Eye, Bone, AlertTriangle, HeartPulse } from 'lucide-react';
import osteoporosisImg from '../assets/images/osteoporosis_bone_1794803971824.jpg';
import spineDisordersFourImg from '../assets/images/spine_disorders_four_1794804187386.jpg';

type SpineFocus = 'all' | 'normal' | 'kifosis' | 'lordosis' | 'skoliosis';

const SPINE_FOUR_INFO: {
  id: Exclude<SpineFocus, 'all'>;
  title: string;
  direction: string;
  trigger: string;
  desc: string;
  badgeColor: string;
}[] = [
  {
    id: 'normal',
    title: '1. Tulang Belakang Normal',
    direction: 'Poros Lurus Seimbang',
    trigger: 'Postur tegak ergonomis',
    desc: 'Tampak belakang lurus simetris; tampak samping membentuk lengkung huruf S ringan yang menopang beban tubuh secara merata.',
    badgeColor: 'bg-[#EBF2EC] text-[#4E6C54] border-[#6B8E73]/40'
  },
  {
    id: 'kifosis',
    title: '2. Kifosis (Bungkuk)',
    direction: 'Melengkung Belakang (Torakal)',
    trigger: 'Sering membungkuk / menunduk ke layar gawai',
    desc: 'Punggung atas melengkung berlebihan ke belakang sehingga bahu membulat bungkuk dan kepala condong ke depan.',
    badgeColor: 'bg-amber-50 text-amber-900 border-amber-300'
  },
  {
    id: 'lordosis',
    title: '3. Lordosis (Membusung)',
    direction: 'Melengkung Depan (Lumbal)',
    trigger: 'Berdiri membusungkan perut berlebih / lemah otot perut',
    desc: 'Tulang pinggang melengkung tajam ke arah depan sehingga perut terdorong maju dan panggul miring ke belakang.',
    badgeColor: 'bg-rose-50 text-rose-900 border-rose-300'
  },
  {
    id: 'skoliosis',
    title: '4. Skoliosis (Huruf "S")',
    direction: 'Melengkung Samping (Lateral)',
    trigger: 'Duduk miring / beban tas satu sisi bahu',
    desc: 'Tulang belakang melengkung ke arah samping kiri atau kanan menyerupai huruf "S" atau "C" disertai bahu tidak sejajar.',
    badgeColor: 'bg-sky-50 text-sky-900 border-sky-300'
  }
];

export const DisorderStudy: React.FC = () => {
  const [spineFocus, setSpineFocus] = useState<SpineFocus>('all');
  const [densityView, setDensityView] = useState<'normal' | 'osteoporosis'>('normal');

  return (
    <div className="space-y-6">
      {/* 1. Gangguan Kelengkungan Tulang Belakang (Kifosis, Lordosis, Skoliosis) */}
      <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#1E2C3A] flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#6B8E73]" />
              1. Gangguan Kelengkungan Tulang Belakang (Kifosis, Lordosis & Skoliosis)
            </h3>
            <p className="text-xs text-slate-500">
              Amati perbedaan arah lengkungan garis merah putus-putus, atau klik salah satu kartu di bawah untuk menyorot kelainannya.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSpineFocus('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
              spineFocus === 'all'
                ? 'bg-[#1E2C3A] text-white border-[#1E2C3A]'
                : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-slate-100'
            }`}
          >
            Tampilkan Semua (4 Kondisi)
          </button>
        </div>

        <div className="bg-[#F9F9F7] border border-[#DFE3E6] rounded-xl p-4">
          <div className="relative w-full bg-white rounded-xl border border-[#DFE3E6] overflow-hidden shadow-inner">
            <div className="relative w-full aspect-[16/9]">
              <img
                src={spineDisordersFourImg}
                alt="Perbandingan empat kondisi tulang belakang: Normal, Kifosis, Lordosis, dan Skoliosis"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              {/* Interactive 4-Column Spotlight Overlay */}
              <div className="absolute inset-0 grid grid-cols-4">
                {SPINE_FOUR_INFO.map(item => {
                  const isFocused = spineFocus === 'all' || spineFocus === item.id;
                  const isSelected = spineFocus === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpineFocus(isSelected ? 'all' : item.id)}
                      title={`Sorot ${item.title}`}
                      className={`h-full transition-all duration-300 cursor-pointer border-r last:border-r-0 border-slate-200/60 focus:outline-none ${
                        isSelected
                          ? 'bg-transparent ring-3 ring-inset ring-[#D96B5B]'
                          : isFocused
                          ? 'bg-transparent hover:bg-amber-400/10'
                          : 'bg-white/75 backdrop-blur-[1px]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4 Aligned Explanation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
            {SPINE_FOUR_INFO.map(item => {
              const isSelected = spineFocus === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSpineFocus(isSelected ? 'all' : item.id)}
                  className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-[#D96B5B] ring-2 ring-[#D96B5B]/30 shadow-sm'
                      : 'bg-white border-[#DFE3E6] hover:border-slate-400'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border mb-1.5 ${item.badgeColor}`}
                    >
                      {item.direction}
                    </span>
                    <h4 className="text-xs font-bold text-[#1E2C3A] mb-1">{item.title}</h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed mb-2">{item.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-500">
                    <strong className="text-slate-700">Pemicu:</strong> {item.trigger}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Gangguan Kepadatan Tulang (Osteoporosis vs Normal) */}
      <div className="bg-white rounded-xl border border-[#DFE3E6] p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#1E2C3A] flex items-center gap-2">
              <Bone className="w-5 h-5 text-[#6B8E73]" />
              2. Gangguan Kepadatan Matriks Tulang (Osteoporosis)
            </h3>
            <p className="text-xs text-slate-500">
              Bandingkan struktur mikroskopis trabekula tulang spons yang padat dan sehat dengan tulang osteoporosis yang berongga rapuh.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-[#F9F9F7] p-1 rounded-lg border border-[#DFE3E6]">
            <button
              type="button"
              onClick={() => setDensityView('normal')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
                densityView === 'normal'
                  ? 'bg-[#4E6C54] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Matriks Normal (Padat)
            </button>
            <button
              type="button"
              onClick={() => setDensityView('osteoporosis')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
                densityView === 'osteoporosis'
                  ? 'bg-[#C0392B] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Osteoporosis (Berongga/Rapuh)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F9F9F7] p-5 rounded-xl border border-[#DFE3E6]">
          {/* Realistic Trabecular Bone Cross-Section with Interactive Spotlight */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[320px] rounded-xl border border-[#DFE3E6] bg-white shadow-inner overflow-hidden p-2">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                <img
                  src={osteoporosisImg}
                  alt="Penampang mikroskopis tulang spons normal dibandingkan dengan tulang osteoporosis"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
                <div
                  className={`absolute inset-y-0 left-0 w-1/2 transition-all duration-300 pointer-events-none border-r border-dashed border-slate-400/70 ${
                    densityView === 'normal'
                      ? 'bg-transparent ring-2 ring-inset ring-[#4E6C54]'
                      : 'bg-slate-900/45'
                  }`}
                />
                <div
                  className={`absolute inset-y-0 right-0 w-1/2 transition-all duration-300 pointer-events-none ${
                    densityView === 'osteoporosis'
                      ? 'bg-transparent ring-2 ring-inset ring-[#C0392B]'
                      : 'bg-slate-900/45'
                  }`}
                />
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => setDensityView('normal')}
                  className={`flex-1 text-center py-1 rounded transition-colors ${
                    densityView === 'normal'
                      ? 'bg-[#4E6C54] text-white'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  Tulang Normal (Padat)
                </button>
                <button
                  type="button"
                  onClick={() => setDensityView('osteoporosis')}
                  className={`flex-1 text-center py-1 rounded transition-colors ${
                    densityView === 'osteoporosis'
                      ? 'bg-[#C0392B] text-white'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  Osteoporosis (Keropos)
                </button>
              </div>
            </div>
          </div>

          {/* Focused Mechanism & Signs */}
          <div className="md:col-span-7 space-y-3 text-xs leading-relaxed">
            <div className="bg-white p-4 rounded-xl border border-[#DFE3E6]">
              <h4 className="font-bold text-sm text-[#1E2C3A] mb-1.5 flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-[#6B8E73]" />
                {densityView === 'normal'
                  ? 'Kondisi Matriks Tulang Sehat & Padat'
                  : 'Mekanisme Pengeroposan Tulang (Osteoporosis)'}
              </h4>
              <p className="text-slate-700">
                {densityView === 'normal'
                  ? 'Jalinan trabekula tulang spons tebal, rapat, dan tersusun kokoh oleh simpanan kalsium serta fosfat. Aktivitas sel pembentuk tulang (osteoblas) seimbang sehingga tulang kuat menahan tekanan dan benturan.'
                  : 'Aktivitas sel perombak tulang (osteoklas) melampaui osteoblas akibat defisiensi kalsium, kurang vitamin D, atau faktor usia. Trabekula menipis, menyisakan rongga-rongga besar yang membuat tulang rapuh.'}
              </p>
            </div>

            <div className="bg-amber-50/70 p-3.5 rounded-xl border border-amber-200 text-amber-950 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block mb-0.5">Ciri & Risiko Osteoporosis:</strong>
                <span>
                  Tulang mudah mengalami patah (fraktur) walau hanya terjatuh ringan, nyeri punggung kronis, serta penyusutan tinggi badan seiring bertambahnya usia.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
