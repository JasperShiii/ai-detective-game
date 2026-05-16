import { useGameStore } from '../store/gameStore';
import { motion } from 'framer-motion';
import { Search, Globe } from 'lucide-react';
import { t } from '../lib/i18n';

export default function IntroScreen() {
  const initGame = useGameStore(state => state.initGame);
  const lang = useGameStore(state => state.lang);
  const setLanguage = useGameStore(state => state.setLanguage);
  const texts = t[lang];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center relative"
    >
      <div className="absolute top-4 w-full max-w-md mx-auto left-0 right-0 flex justify-end px-4">
        <button
          onClick={() => setLanguage(lang === 'zh' ? 'en' : 'zh')}
          className="p-2 bg-panel border border-secondary/50 rounded-full shadow-lg active:scale-95 transition-transform flex items-center gap-2"
        >
          <Globe className="w-5 h-5 text-primary" />
        </button>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8 mt-12"
      >
        <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-primary flex items-center justify-center bg-primary/10 shadow-[0_0_15px_rgba(212,165,116,0.3)]">
          <Search className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-primary mb-4 tracking-wider text-shadow-glow">{texts.intro_title}</h1>
        <div className="text-secondary-foreground text-sm leading-relaxed text-[hsl(var(--foreground))/80] whitespace-pre-line">
          {texts.intro_desc}
        </div>
      </motion.div>

      <motion.button
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        onClick={initGame}
        className="px-12 py-3 bg-primary/20 border border-primary text-primary rounded shadow-[0_0_10px_rgba(212,165,116,0.2)] active:scale-95 transition-transform active:bg-primary/30"
      >
        {texts.start_btn}
      </motion.button>
    </motion.div>
  );
}
