import { useGameStore } from '../store/gameStore';
import { motion } from 'framer-motion';
import { MessageSquare, ChevronRight, ChevronLeft, FileText, Target } from 'lucide-react';
import { t } from '../lib/i18n';
import { cn } from '../lib/utils';

export default function SuspectsScreen() {
  const setGameStage = useGameStore(state => state.setGameStage);
  const suspectsObj = useGameStore(state => state.suspects);
  const suspects = Object.values(suspectsObj);
  const setCurrentSuspectId = useGameStore(state => state.setCurrentSuspectId);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];

  const handleSuspectClick = (id: string) => {
    setCurrentSuspectId(id);
    setGameStage('investigation');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-screen pb-24 relative"
    >
      <div className="flex items-center p-4 border-b border-secondary/30 bg-background/95 sticky top-0 z-10">
        <button onClick={() => setGameStage('background')} className="p-2 -ml-2 active:bg-secondary/20 rounded">
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
        <h2 className="font-bold text-primary flex-1 text-center pr-8">{texts.suspects_title}</h2>
      </div>
      
      <div className="space-y-4 p-6">
        {suspects.map((suspect, index) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={suspect.id}
            onClick={() => handleSuspectClick(suspect.id)}
            className={cn(
              "flex items-center gap-4 p-4 rounded border bg-panel cursor-pointer active:scale-95 transition-all",
              suspect.chatCount > 0 ? "border-secondary/50" : "border-primary/50 hover:border-primary shadow-[0_0_8px_rgba(212,165,116,0.1)]"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-full border flex items-center justify-center text-xl shrink-0",
              suspect.avatarColor
            )}>
              {suspect.avatar}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[hsl(var(--foreground))]">{suspect.name[lang]}</h3>
                {suspect.chatCount > 0 && (
                  <span className="text-xs text-secondary flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" />
                    {suspect.chatCount}{texts.suspects_chat_count}
                  </span>
                )}
              </div>
              <p className="text-xs text-[hsl(var(--foreground))/70] mt-1">{suspect.identity[lang]} · {suspect.trait[lang]}</p>
            </div>
            
            <ChevronRight className="w-5 h-5 text-secondary shrink-0" />
          </motion.div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none flex justify-center">
        <div className="w-full max-w-md pointer-events-auto p-4 bg-background border-t border-secondary/30 flex gap-4">
          <button
            onClick={() => setGameStage('clue_board')}
            className="flex-1 py-3 bg-panel border border-secondary/50 text-[hsl(var(--foreground))] rounded flex items-center justify-center gap-2 active:bg-secondary/20 transition-colors"
          >
            <FileText className="w-4 h-4" />
            {texts.nav_clues}
          </button>
          <button
            onClick={() => setGameStage('accusation')}
            className="flex-1 py-3 bg-danger/20 border border-danger text-danger rounded flex items-center justify-center gap-2 active:bg-danger/30 transition-colors"
          >
            <Target className="w-4 h-4" />
            {texts.acc_title}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
