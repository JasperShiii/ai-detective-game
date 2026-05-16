import { useGameStore } from '../store/gameStore';
import { motion } from 'framer-motion';
import { Clock, MapPin, Skull } from 'lucide-react';
import { t } from '../lib/i18n';

export default function BackgroundScreen() {
  const setGameStage = useGameStore(state => state.setGameStage);
  const caseInfo = useGameStore(state => state.caseInfo);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];

  if (!caseInfo) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full"
    >
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-12">
        <h2 className="text-2xl font-bold text-primary mb-8 border-b border-secondary/50 pb-4">{texts.bg_title}</h2>
        
        <div className="space-y-6">
        <div className="bg-panel p-4 rounded border border-secondary/30 shadow-md">
          <p className="text-sm leading-relaxed text-[hsl(var(--foreground))]">
            {caseInfo.background[lang]}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-panel/50 rounded border border-secondary/20">
            <Clock className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <div className="text-xs text-secondary">{texts.bg_time}</div>
              <div className="text-sm">{caseInfo.time[lang]}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-panel/50 rounded border border-secondary/20">
            <MapPin className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <div className="text-xs text-secondary">{texts.bg_location}</div>
              <div className="text-sm">{caseInfo.location[lang]}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-panel/50 rounded border border-secondary/20">
            <Skull className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <div className="text-xs text-secondary">{texts.bg_victim}</div>
              <div className="text-sm">{caseInfo.victim[lang]}</div>
            </div>
          </div>
          </div>
        </div>
      </div>
      
      <div className="shrink-0 p-4 border-t border-secondary/30 bg-background">
        <button
          onClick={() => setGameStage('suspects')}
          className="w-full py-3 bg-primary/20 border border-primary text-primary rounded active:scale-95 transition-transform font-bold tracking-wide"
        >
          {texts.bg_btn}
        </button>
      </div>
    </motion.div>
  );
}
