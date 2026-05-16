import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Target } from 'lucide-react';
import { t } from '../lib/i18n';
import { cn } from '../lib/utils';

export default function AccusationScreen() {
  const setGameStage = useGameStore(state => state.setGameStage);
  const suspectsObj = useGameStore(state => state.suspects);
  const suspects = Object.values(suspectsObj);
  const makeAccusation = useGameStore(state => state.makeAccusation);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleConfirm = () => {
    if (selectedId) {
      makeAccusation(selectedId);
    }
  };

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex items-center p-4 border-b border-secondary/30 bg-background/95 shrink-0">
        <button onClick={() => setGameStage('suspects')} className="p-2 -ml-2 active:bg-secondary/20 rounded">
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
        <h2 className="font-bold text-danger flex-1 text-center pr-8">{texts.acc_title}</h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        <p className="text-sm text-center text-[hsl(var(--foreground))/80] mb-6">{texts.acc_desc}</p>

        {suspects.map(suspect => (
          <div
            key={suspect.id}
            onClick={() => setSelectedId(suspect.id)}
            className={cn(
              "p-4 rounded border cursor-pointer active:scale-95 transition-all flex items-center justify-between",
              selectedId === suspect.id 
                ? "bg-danger/10 border-danger shadow-[0_0_10px_rgba(197,48,48,0.2)]" 
                : "bg-panel border-secondary/50"
            )}
          >
            <div>
              <div className="font-bold text-[hsl(var(--foreground))]">{suspect.name[lang]}</div>
              <div className="text-xs text-[hsl(var(--foreground))/70]">{suspect.identity[lang]}</div>
            </div>
            <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center", selectedId === suspect.id ? "border-danger" : "border-secondary")}>
              {selectedId === suspect.id && <div className="w-3 h-3 rounded-full bg-danger" />}
            </div>
          </div>
        ))}
      </div>

      <div className="shrink-0 p-4 border-t border-secondary/30 bg-background">
        <button
          disabled={!selectedId}
          onClick={() => setShowConfirm(true)}
          className="w-full py-3 bg-danger/20 border border-danger text-danger rounded flex items-center justify-center gap-2 active:bg-danger/30 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed"
        >
          <Target className="w-5 h-5" />
          {texts.acc_btn}
        </button>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-panel p-6 rounded-xl border border-danger/50 w-full max-w-sm"
            >
              <h3 className="text-xl font-bold text-danger mb-2">{texts.acc_confirm_title}</h3>
              <p className="text-sm text-[hsl(var(--foreground))/80] mb-6">
                {texts.acc_confirm_desc.replace('{name}', suspects.find(s => s.id === selectedId)?.name[lang] || '')}
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-2 border border-secondary text-secondary rounded active:bg-secondary/20"
                >
                  {texts.acc_confirm_cancel}
                </button>
                <button
                  onClick={handleConfirm}
                  className="flex-1 py-2 bg-danger text-white rounded active:bg-danger/80"
                >
                  {texts.acc_confirm_ok}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}