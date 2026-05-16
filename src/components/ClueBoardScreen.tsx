import { useGameStore } from '../store/gameStore';
import { motion } from 'framer-motion';
import { ChevronLeft, FileText } from 'lucide-react';
import { t } from '../lib/i18n';

export default function ClueBoardScreen() {
  const setGameStage = useGameStore(state => state.setGameStage);
  const evidenceObj = useGameStore(state => state.evidence);
  const evidence = Object.values(evidenceObj);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center p-4 border-b border-secondary/30 bg-background/95 shrink-0">
        <button onClick={() => setGameStage('suspects')} className="p-2 -ml-2 active:bg-secondary/20 rounded">
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
        <h2 className="font-bold text-primary flex-1 text-center pr-8">{texts.clue_title}</h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {evidence.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-panel border border-secondary/30 rounded p-4 flex flex-col gap-2 shadow-md"
          >
            <div className="flex items-center gap-2 text-primary border-b border-secondary/30 pb-2">
              <FileText className="w-4 h-4" />
              <span className="font-bold text-sm">{item.name[lang]}</span>
            </div>
            <p className="text-xs text-[hsl(var(--foreground))/70] mt-1">{item.description[lang]}</p>
            <div className="mt-2 bg-background p-2 rounded border border-secondary/20 text-xs font-mono text-[hsl(var(--foreground))/90]">
              {item.content[lang]}
            </div>
          </motion.div>
        ))}
        {evidence.length === 0 && (
          <div className="col-span-full text-center text-secondary py-12">{texts.clue_empty}</div>
        )}
      </div>
    </div>
  );
}