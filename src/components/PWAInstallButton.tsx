import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWA';
import { Smartphone, Download, X, CheckCircle2, Share2 } from 'lucide-react';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Hide when already running as an installed standalone app
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="px-3 py-1.5 rounded-lg border border-[#3B5F7D]/40 bg-[#EBF2EC]/60 hover:bg-[#DDE9DF] text-[#1E2C3A] text-xs font-bold flex items-center gap-1.5 transition-colors"
        title="Install E-bones sebagai aplikasi di HP atau Desktop"
      >
        {isInstallable ? (
          <Download className="w-3.5 h-3.5 text-[#4E6C54]" />
        ) : (
          <Smartphone className="w-3.5 h-3.5 text-[#3B5F7D]" />
        )}
        <span className="hidden sm:inline">Install di HP</span>
      </button>

      {showGuideModal && (
        <div className="fixed inset-0 z-50 bg-[#1E2C3A]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#DFE3E6] max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#4E6C54] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#6B8E73] uppercase tracking-wider">
                    Mode Aplikasi Seluler (PWA)
                  </span>
                  <h3 className="text-base font-bold text-[#1E2C3A]">
                    Pasang E-bones di HP Anda
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="bg-[#F9F9F7] p-4 rounded-xl border border-[#DFE3E6] text-xs text-slate-700 space-y-2 leading-relaxed">
                <p className="font-bold text-[#1E2C3A] flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-[#3B5F7D]" />
                  Panduan untuk iPhone / iPad (Safari):
                </p>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>
                    Ketuk tombol <strong>Bagikan (Share)</strong> pada bilah Safari di bawah layar.
                  </li>
                  <li>
                    Gulir ke bawah dan pilih <strong>Tambahkan ke Layar Utama (Add to Home Screen)</strong>.
                  </li>
                  <li>Ketuk <strong>Tambah</strong> untuk menjalankan E-bones layar penuh layaknya aplikasi.</li>
                </ol>
              </div>
            ) : (
              <div className="bg-[#F9F9F7] p-4 rounded-xl border border-[#DFE3E6] text-xs text-slate-700 space-y-2 leading-relaxed">
                <p className="font-bold text-[#1E2C3A] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4E6C54]" />
                  Panduan untuk Android (Google Chrome):
                </p>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>
                    Buka tautan aplikasi ini di <strong>Google Chrome HP</strong> (bukan di dalam pratinjau/iframe).
                  </li>
                  <li>
                    Ketuk menu titik tiga <strong>(⋮)</strong> di pojok kanan atas browser Chrome.
                  </li>
                  <li>
                    Pilih <strong>Tambahkan ke layar utama / Install aplikasi</strong> — Chrome akan memasang ikon E-bones langsung di menu aplikasi Android Anda.
                  </li>
                </ol>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold transition-colors"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
};
