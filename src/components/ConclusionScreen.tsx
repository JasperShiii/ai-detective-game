import { useGameStore } from '../store/gameStore';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, RefreshCw, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';
import { t } from '../lib/i18n';

export default function ConclusionScreen() {
  const won = useGameStore(state => state.won);
  const startCase = useGameStore(state => state.startCase);
  const currentCaseId = useGameStore(state => state.currentCaseId);
  const caseInfo = useGameStore(state => state.caseInfo);
  const suspects = useGameStore(state => state.suspects);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];

  if (won === null || !caseInfo) return null;

  const killer = suspects[caseInfo.trueKillerId];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col min-h-screen p-6 pt-12 pb-32"
    >
      <div className="flex flex-col items-center text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center mb-4",
            won ? "bg-green-500/20 text-green-500" : "bg-danger/20 text-danger"
          )}
        >
          {won ? <CheckCircle className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
        </motion.div>
        <h2 className={cn("text-3xl font-bold", won ? "text-green-500" : "text-danger")}>
          {won ? texts.con_win_title : texts.con_lose_title}
        </h2>
        <p className="mt-2 text-[hsl(var(--foreground))/80]">
          {won ? texts.con_win_desc : texts.con_lose_desc}
        </p>
      </div>

      <div className="bg-panel rounded border border-secondary/30 p-5 mb-8 shadow-md">
        <h3 className="text-primary font-bold mb-3 border-b border-secondary/50 pb-2">{texts.con_truth}</h3>
        <p className="text-sm leading-relaxed">
          {texts.con_truth_desc
            .replace('{name}', killer?.name[lang] || '')
            .replace('{identity}', killer?.identity[lang] || '')
            .replace('{truth}', caseInfo.truth[lang])}
        </p>
      </div>

      <div className="bg-primary/10 rounded border border-primary/30 p-5 mb-8">
        <h3 className="text-primary font-bold mb-3 border-b border-primary/30 pb-2">{texts.con_ai_summary}</h3>
        <div className="space-y-4 text-sm leading-relaxed">
          <div>
            <strong className="text-primary">{texts.con_ai_1_title}</strong>
            <p className="text-[hsl(var(--foreground))/80]">{texts.con_ai_1_desc}</p>
          </div>
          <div>
            <strong className="text-primary">{texts.con_ai_2_title}</strong>
            <p className="text-[hsl(var(--foreground))/80]">{texts.con_ai_2_desc}</p>
          </div>
          <div>
            <strong className="text-primary">{texts.con_ai_3_title}</strong>
            <p className="text-[hsl(var(--foreground))/80]">{texts.con_ai_3_desc}</p>
          </div>
          <div>
            <strong className="text-primary">{texts.con_ai_4_title}</strong>
            <p className="text-[hsl(var(--foreground))/80]">{texts.con_ai_4_desc}</p>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none flex justify-center">
        <div className="w-full max-w-md pointer-events-auto p-4 bg-background border-t border-secondary/30 flex gap-4">
          <button
            onClick={() => currentCaseId && startCase(currentCaseId)}
            className="flex-1 py-3 bg-panel border border-secondary text-secondary-foreground rounded flex items-center justify-center gap-2 active:bg-secondary/20 text-[hsl(var(--foreground))]"
          >
            <RotateCcw className="w-4 h-4" />
            {lang === 'zh' ? '重开此案' : 'Replay'}
          </button>
          <button
            onClick={() => startCase()}
            className="flex-1 py-3 bg-primary/20 border border-primary text-primary rounded flex items-center justify-center gap-2 active:bg-primary/30 font-bold"
          >
            <RefreshCw className="w-4 h-4" />
            {texts.con_restart}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
