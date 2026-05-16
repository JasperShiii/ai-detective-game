import { useGameStore } from '../store/gameStore';
import { motion } from 'framer-motion';
import { Search, Globe, Archive } from 'lucide-react';
import { t } from '../lib/i18n';

export default function IntroScreen() {
  const startCase = useGameStore(state => state.startCase);
  const setGameStage = useGameStore(state => state.setGameStage);
  const lang = useGameStore(state => state.lang);
  const setLanguage = useGameStore(state => state.setLanguage);
  const texts = t[lang];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center h-full p-6 text-center relative overflow-y-auto"
    >
      <div className="absolute top-4 w-full left-0 right-0 flex justify-end px-4 z-50 pointer-events-none">
        <button
          onClick={() => setLanguage(lang === 'zh' ? 'en' : 'zh')}
          className="pointer-events-auto px-4 py-2 bg-panel border border-secondary/50 rounded-full shadow-lg active:scale-95 transition-transform flex items-center gap-2"
        >
          <Globe className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold text-primary">{lang === 'zh' ? 'English' : '中文'}</span>
        </button>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8 mt-12"
      >
        <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-primary flex items-center justify-center bg-primary/10 shadow-primary-glow">
          <Search className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-primary mb-4 tracking-wider text-shadow-glow">{texts.intro_title}</h1>
        <div className="text-secondary-foreground text-sm leading-relaxed text-[hsl(var(--foreground))/80] whitespace-pre-line max-w-md mx-auto">
          {texts.intro_desc}
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-xs mx-auto space-y-4"
      >
        <button
          onClick={() => startCase()}
          className="w-full px-12 py-3 bg-primary/20 border border-primary text-primary rounded shadow-primary-glow active:scale-95 transition-transform active:bg-primary/30"
        >
          {texts.start_btn}
        </button>
        
        <button
          onClick={() => setGameStage('history')}
          className="w-full px-12 py-3 bg-panel border border-secondary text-secondary-foreground rounded active:scale-95 transition-transform hover:bg-secondary/20 flex items-center justify-center gap-2 text-[hsl(var(--foreground))]"
        >
          <Archive className="w-4 h-4" />
          {texts.nav_history}
        </button>
      </motion.div>
    </motion.div>
  );
}
