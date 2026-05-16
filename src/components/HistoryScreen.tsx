import { useGameStore } from '../store/gameStore';
import { motion } from 'framer-motion';
import { ChevronLeft, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { t } from '../lib/i18n';
import { cn } from '../lib/utils';

export default function HistoryScreen() {
  const setGameStage = useGameStore(state => state.setGameStage);
  const history = useGameStore(state => state.history);
  const startCase = useGameStore(state => state.startCase);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];

  const title = texts.nav_history;
  const emptyText = lang === 'zh' ? '暂无历史案件。快去侦破你的第一个案件吧！' : 'No history yet. Go solve your first case!';

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex items-center p-4 border-b border-secondary/30 bg-background/95 shrink-0">
        <button onClick={() => setGameStage('intro')} className="p-2 -ml-2 active:bg-secondary/20 rounded">
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
        <h2 className="font-bold text-primary flex-1 text-center pr-8">{title}</h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {history.length === 0 ? (
          <div className="text-center text-secondary py-12 px-4 leading-relaxed">
            {emptyText}
          </div>
        ) : (
          history.map((record) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={record.playId}
              className="bg-panel border border-secondary/30 rounded-lg p-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-secondary/20 pb-3 mb-3">
                <h3 className="font-bold text-[hsl(var(--foreground))] line-clamp-1 flex-1 pr-2">
                  {record.caseName[lang]}
                </h3>
                <div className={cn("flex items-center gap-1 text-sm font-bold shrink-0", record.won ? "text-green-500" : "text-danger")}>
                  {record.won ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {record.won ? (lang === 'zh' ? '破案成功' : 'Solved') : (lang === 'zh' ? '指认失败' : 'Failed')}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-secondary">
                  {new Date(record.date).toLocaleString()}
                </span>
                
                <button
                  onClick={() => {
                    startCase(record.caseId);
                  }}
                  className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/30 rounded text-xs flex items-center gap-1 hover:bg-primary/20 transition-colors active:scale-95"
                >
                  <RotateCcw className="w-3 h-3" />
                  {lang === 'zh' ? '重开此案' : 'Replay'}
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}