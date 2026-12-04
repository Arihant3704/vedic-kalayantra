import React from 'react';
import { X, Settings, Check, Layers } from 'lucide-react';
import { FestivalListMeta } from '../engine/backendApi';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableLists: FestivalListMeta[];
  enabledLists: string[];
  onToggleList: (listId: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  availableLists,
  enabledLists,
  onToggleList,
}) => {
  if (!isOpen) return null;

  // Never expose 'private' list in GUI settings
  const visibleLists = availableLists.filter((l) => l.id !== 'private');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-slate-900 border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/40 flex items-center justify-center">
              <Settings className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-base text-amber-100">
                Calendar &amp; Festival Settings
              </h2>
              <p className="text-[11px] text-slate-400">
                Choose which festival lists appear in Kaladarshana &amp; Panchanga
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
            title="Close Settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <Layers className="w-4 h-4" />
            <span>Visible Festival Lists</span>
          </div>

          <div className="space-y-2.5">
            {visibleLists.map((list) => {
              const isEnabled = enabledLists.includes(list.id);
              return (
                <button
                  key={list.id}
                  type="button"
                  onClick={() => onToggleList(list.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                    isEnabled
                      ? 'bg-amber-500/10 border-amber-500/40 shadow-sm'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                        style={{ backgroundColor: list.color || '#f59e0b' }}
                      />
                      <span className="font-semibold text-sm text-slate-100">
                        {list.name}
                      </span>
                      {list.count > 0 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                          {list.count}
                        </span>
                      )}
                      {(list.id === 'common_festivals' || list.id === 'common_vratas' || list.id === 'common_sankrantis' || list.id === 'common_yogas') && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                          Default
                        </span>
                      )}
                    </div>
                    {list.description && (
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {list.description}
                      </p>
                    )}
                  </div>

                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isEnabled
                        ? 'bg-amber-500 border-amber-400 text-slate-950'
                        : 'bg-slate-900 border-slate-700 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            {enabledLists.length === 0
              ? 'No lists selected'
              : `${enabledLists.length} list${enabledLists.length === 1 ? '' : 's'} active`}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

