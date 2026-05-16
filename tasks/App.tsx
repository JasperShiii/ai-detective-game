import { useGameStore } from './store/gameStore';
import IntroScreen from './components/IntroScreen';
import BackgroundScreen from './components/BackgroundScreen';
import SuspectsScreen from './components/SuspectsScreen';
import InvestigationScreen from './components/InvestigationScreen';
import ClueBoardScreen from './components/ClueBoardScreen';
import AccusationScreen from './components/AccusationScreen';
import ConclusionScreen from './components/ConclusionScreen';
import NavigationDrawer from './components/NavigationDrawer';

const App = () => {
  const gameStage = useGameStore((state) => state.gameStage);

  return (
    <div className="w-full h-full min-h-screen bg-[hsl(var(--background))] flex justify-center text-[hsl(var(--foreground))]">
      <div className="w-full max-w-md bg-[hsl(var(--background))] min-h-screen relative shadow-2xl border-x border-[hsl(var(--secondary))/30]">
        <NavigationDrawer />
        {gameStage === 'intro' && <IntroScreen />}
        {gameStage === 'background' && <BackgroundScreen />}
        {gameStage === 'suspects' && <SuspectsScreen />}
        {gameStage === 'investigation' && <InvestigationScreen />}
        {gameStage === 'clue_board' && <ClueBoardScreen />}
        {gameStage === 'accusation' && <AccusationScreen />}
        {gameStage === 'conclusion' && <ConclusionScreen />}
      </div>
    </div>
  );
};

export default App;
