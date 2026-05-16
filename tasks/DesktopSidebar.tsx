import { useGameStore } from '../store/gameStore';
import { Globe, Users, FileText, Target, FileSearch, Home } from 'lucide-react';
import { t } from '../lib/i18n';
import { cn } from '../lib/utils';

export default function DesktopSidebar() {
  const lang = useGameStore(state => state.lang);
  const setLanguage = useGameStore(state => state.setLanguage);
  const gameStage = useGameStore(state => state.gameStage);
  const setGameStage = useGameStore(state => state.setGameStage);
  const quitToHome = useGameStore(state => state.quitToHome);
  
  const texts = t[lang];

  if (gameStage === 'intro' || gameStage === 'history') return null;

  const navItems = [
    { id: 'background', label: texts.nav_bg, icon: FileSearch },
    { id: 'suspects', label: texts.nav_suspects, icon: Users },
    { id: 'clue_board', label: texts.nav_clues, icon: FileText },
    { id: 'accusation', label: texts.nav_accusation, icon: Target },
  ];

  return (
    <div className="hidden md:flex w-64 bg-panel border-r border-secondary/30 flex-col h-full shrink-0">
      <div className="p-6 border-b border-secondary/30">
        <h2 className="font-bold text-primary text-lg tracking-wider">Unmasking AI's Lies</h2>
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-2 px-3">
        {navItems.map((item) => {
          const isActive = gameStage === item.id || (item.id === 'suspects' && gameStage === 'investigation');
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setGameStage(item.id as any)}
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

      <div className="p-4 border-t border-secondary/30 space-y-3">
        <button
          onClick={quitToHome}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-danger/10 border border-danger/50 text-danger rounded-lg hover:bg-danger/20 transition-colors text-sm font-bold"
        >
          <Home className="w-4 h-4" />
          {lang === 'zh' ? '退出当前案件' : 'Quit Case'}
        </button>
        <button
          onClick={() => setLanguage(lang === 'zh' ? 'en' : 'zh')}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-background border border-secondary/50 rounded-lg hover:bg-secondary/20 transition-colors text-sm text-[hsl(var(--foreground))]"
        >
          <Globe className="w-4 h-4" />
          {lang === 'zh' ? 'English' : '中文'}
        </button>
      </div>
    </div>
  );
}