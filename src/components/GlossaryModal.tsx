import React, { useState } from 'react';
import { GLOSSARY_ITEMS } from '../data/labData';
import { BookA, Search, X, Tag } from 'lucide-react';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!isOpen) return null;

  const filtered = GLOSSARY_ITEMS.filter(item =>
    item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#1E2C3A]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-[#DFE3E6] max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl my-auto">
        {/* Header */}
        <div className="p-5 border-b border-[#DFE3E6] flex items-center justify-between bg-[#F9F9F7] rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#4E6C54] flex items-center justify-center font-bold">
              <BookA className="w-5 h-5 text-[#4E6C54]" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                Kamus Istilah Anatomi & Fisiologi
              </span>
              <h3 className="text-base font-bold text-[#1E2C3A]">
                Glosarium Sains Sistem Gerak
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

        {/* Search Input */}
        <div className="p-4 border-b border-slate-100 bg-white">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari istilah sains (misal: tendon, ligamen, osteoblas)..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#DFE3E6] text-xs font-medium focus:outline-none focus:border-[#6B8E73] bg-[#F9F9F7]"
            />
          </div>
        </div>

        {/* Glossary Items List */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1 text-xs leading-relaxed">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              Tidak ditemukan istilah sains dengan kata kunci "{searchQuery}".
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-[#DFE3E6] bg-[#F9F9F7] hover:border-[#6B8E73]/50 transition-colors">
                <div className="flex items-center justify-between mb-1.5 flex-wrap gap-2">
                  <h4 className="text-sm font-bold text-[#1E2C3A]">{item.term}</h4>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EBF2EC] text-[#4E6C54] flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {item.category}
                  </span>
                </div>
                <p className="text-slate-700 mb-2">{item.definition}</p>
                <div className="text-[11px] text-slate-500 italic bg-white p-2 rounded border border-slate-200">
                  <strong>Contoh dalam tubuh:</strong> {item.example}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#DFE3E6] bg-[#F9F9F7] rounded-b-2xl flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#1E2C3A] text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            Tutup Glosarium
          </button>
        </div>
      </div>
    </div>
  );
};
