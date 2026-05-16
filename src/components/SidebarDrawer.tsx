import { useState, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { Globe, Users, FileText, Target, FileSearch, Home, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { t } from '../lib/i18n';
import { cn } from '../lib/utils';
import { CASES } from '../data/cases';

export default function SidebarDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const lang = useGameStore(state => state.lang);
  const setLanguage = useGameStore(state => state.setLanguage);
  const gameStage = useGameStore(state => state.gameStage);
  const setGameStage = useGameStore(state => state.setGameStage);
  const quitToHome = useGameStore(state => state.quitToHome);
  const evidenceStore = useGameStore(state => state.evidence);
  const currentCaseId = useGameStore(state => state.currentCaseId);
  
  const texts = t[lang];

  // Calculate progress
  let totalEvidence = 0;
  let unlockedEvidence = 0;
  if (currentCaseId) {
    const script = CASES.find(c => c.id === currentCaseId);
    if (script) {
      totalEvidence = script.evidence.length;
      unlockedEvidence = script.evidence.filter(e => {
        const ev = Object.values(evidenceStore).find(stored => stored.id === e.id);
        return ev && !ev.isHidden;
      }).length;
    }
  }

  // Auto-close on mobile when changing stage, but wait, if it's overlay, we can just auto-close always.
  const navigateTo = (stage: any) => {
    setGameStage(stage);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  // Keep it open on desktop by default? The user said "点击箭头扩展", so let's start closed.
  // Actually, if it's closed, they will click to open.
  
  if (gameStage === 'intro' || gameStage === 'history') return null;

  const navItems = [
    { id: 'background', label: texts.nav_bg, icon: FileSearch },
    { id: 'suspects', label: texts.nav_suspects, icon: Users },
    { id: 'clue_board', label: texts.nav_clues, icon: FileText },
    { id: 'accusation', label: texts.nav_accusation, icon: Target },
  ];

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute left-0 top-3/4 -translate-y-1/2 z-40"
          >
            <button
              onClick={() => setIsOpen(true)}
              className="bg-panel p-2 py-6 rounded-r-xl border-y border-r border-secondary/50 shadow-lg flex items-center justify-center text-primary active:bg-secondary/20 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Optional invisible click-away zone for mobile */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 z-40 bg-transparent md:hidden"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-64 bg-panel border-r border-secondary/30 shadow-2xl flex flex-col z-50"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute -right-8 top-3/4 -translate-y-1/2 bg-panel p-2 py-6 rounded-r-xl border-y border-r border-secondary/50 shadow-lg text-primary active:bg-secondary/20"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="p-6 border-b border-secondary/30 bg-background/50">
                <h2 className="font-bold text-primary tracking-wider mb-4">Unmasking AI's Lies</h2>
                {currentCaseId && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-secondary">
                      <span>{lang === 'zh' ? '线索收集进度' : 'Clues Collected'}</span>
                      <span className="text-primary font-bold">{unlockedEvidence} / {totalEvidence}</span>
                    </div>
                    <div className="w-full h-1.5 bg-secondary/20 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-500 ease-out shadow-primary-glow"
                        style={{ width: `${totalEvidence > 0 ? (unlockedEvidence / totalEvidence) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto py-4 space-y-2 px-3">
                {navItems.map((item) => {
                  const isActive = gameStage === item.id || (item.id === 'suspects' && gameStage === 'investigation');
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left",
                        isActive 
                          ? "bg-primary/20 text-primary font-bold border border-primary/30" 
                          : "text-secondary hover:bg-secondary/10 hover:text-[hsl(var(--foreground))]"
                      )}
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 border-t border-secondary/30 space-y-3 bg-background/50">
                <button
                  onClick={() => {
                    quitToHome();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-danger/10 border border-danger/50 text-danger rounded-lg hover:bg-danger/20 transition-colors text-sm font-bold"
                >
                  <Home className="w-4 h-4 shrink-0" />
                  {lang === 'zh' ? '退出当前案件' : 'Quit Case'}
                </button>
                <button
                  onClick={() => setLanguage(lang === 'zh' ? 'en' : 'zh')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-background border border-secondary/50 rounded-lg hover:bg-secondary/20 transition-colors text-sm text-[hsl(var(--foreground))]"
                >
                  <Globe className="w-4 h-4 shrink-0" />
                  {lang === 'zh' ? 'English' : '中文'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}