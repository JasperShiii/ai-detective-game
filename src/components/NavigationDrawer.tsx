import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { Menu, X, Globe, Users, FileText, Target, FileSearch, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { t } from '../lib/i18n';
import { cn } from '../lib/utils';

export default function NavigationDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const lang = useGameStore(state => state.lang);
  const setLanguage = useGameStore(state => state.setLanguage);
  const gameStage = useGameStore(state => state.gameStage);
  const setGameStage = useGameStore(state => state.setGameStage);
  const quitToHome = useGameStore(state => state.quitToHome);
  
  const texts = t[lang];

  if (gameStage === 'intro' || gameStage === 'history') return null;

  const navigateTo = (stage: any) => {
    setGameStage(stage);
    setIsOpen(false);
  };

  const navItems = [
    { id: 'background', label: texts.nav_bg, icon: FileSearch },
    { id: 'suspects', label: texts.nav_suspects, icon: Users },
    { id: 'clue_board', label: texts.nav_clues, icon: FileText },
    { id: 'accusation', label: texts.nav_accusation, icon: Target },
  ];

  return (
    <>
      <div className="fixed top-4 w-full max-w-md mx-auto left-0 right-0 z-40 pointer-events-none flex justify-end px-4">
        <button 
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto p-2 bg-panel border border-secondary/50 rounded-full shadow-lg active:scale-95 transition-transform"
        >
          <Menu className="w-5 h-5 text-primary" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-center pointer-events-none">
            <div className="w-full max-w-md h-full relative pointer-events-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="absolute top-0 right-0 bottom-0 w-64 bg-background border-l border-secondary/30 shadow-2xl flex flex-col"
              >
              <div className="flex items-center justify-between p-4 border-b border-secondary/30">
                <span className="font-bold text-primary">{texts.nav_menu}</span>
                <button onClick={() => setIsOpen(false)} className="p-1 active:bg-secondary/20 rounded-full">
                  <X className="w-5 h-5 text-secondary-foreground" />
                </button>
              </div>

              <div className="flex-1 py-4 flex flex-col gap-2 px-3">
                {navItems.map(item => {
                  const Icon = item.icon;
                  const isActive = gameStage === item.id || (gameStage === 'investigation' && item.id === 'suspects');
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg transition-colors text-left",
                        isActive 
                          ? "bg-primary/20 text-primary border border-primary/50" 
                          : "text-[hsl(var(--foreground))] hover:bg-secondary/20 active:bg-secondary/30"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 border-t border-secondary/30 space-y-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    quitToHome();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-danger/10 border border-danger/50 text-danger rounded hover:bg-danger/20 transition-colors text-sm font-bold"
                >
                  <Home className="w-4 h-4" />
                  {lang === 'zh' ? '退出当前案件' : 'Quit Case'}
                </button>
                <button
                  onClick={() => setLanguage(lang === 'zh' ? 'en' : 'zh')}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-panel border border-secondary/50 rounded hover:bg-secondary/20 transition-colors text-sm text-[hsl(var(--foreground))]"
                >
                  <Globe className="w-4 h-4" />
                  {lang === 'zh' ? 'English' : '中文'}
                </button>
              </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
