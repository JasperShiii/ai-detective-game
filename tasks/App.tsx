import { useGameStore } from './store/gameStore';
import IntroScreen from './components/IntroScreen';
import BackgroundScreen from './components/BackgroundScreen';
import SuspectsScreen from './components/SuspectsScreen';
import InvestigationScreen from './components/InvestigationScreen';
import ClueBoardScreen from './components/ClueBoardScreen';
import AccusationScreen from './components/AccusationScreen';
import ConclusionScreen from './components/ConclusionScreen';
import SidebarDrawer from './components/SidebarDrawer';
import HistoryScreen from './components/HistoryScreen';

const App = () => {
  const gameStage = useGameStore((state) => state.gameStage);

  return (
    <div className="w-full h-screen bg-black flex justify-center text-[hsl(var(--foreground))] overflow-hidden">
      <div className="w-full md:max-w-4xl lg:max-w-5xl bg-[hsl(var(--background))] h-full relative shadow-2xl border-x border-[hsl(var(--secondary))/30] flex overflow-hidden">
        <SidebarDrawer />
        <div className="flex-1 relative overflow-hidden h-full flex flex-col bg-background">
          {gameStage === 'intro' && <IntroScreen />}
          {gameStage === 'history' && <HistoryScreen />}
          {gameStage === 'background' && <BackgroundScreen />}
          {gameStage === 'suspects' && <SuspectsScreen />}
          {gameStage === 'investigation' && <InvestigationScreen />}
          {gameStage === 'clue_board' && <ClueBoardScreen />}
          {gameStage === 'accusation' && <AccusationScreen />}
          {gameStage === 'conclusion' && <ConclusionScreen />}
        </div>
      </div>
    </div>
  );
};

export default App;
