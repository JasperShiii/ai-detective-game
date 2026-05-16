import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CASES } from '../data/cases';

export type GameStage = 
  | 'intro' 
  | 'background' 
  | 'suspects' 
  | 'investigation' 
  | 'clue_board' 
  | 'accusation' 
  | 'conclusion'
  | 'history';

export interface ChatMessage {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export interface Suspect {
  id: string;
  name: { zh: string; en: string };
  identity: { zh: string; en: string };
  trait: { zh: string; en: string };
  avatar: string;
  avatarColor: string;
  isKiller: boolean;
  basePrompt: { zh: string; en: string };
  paramTemp: number; // 0 to 100
  paramTopP: number; // 0 to 100
  activeRAG: string[]; // evidence IDs
  injectedSystem: string;
  chatHistory: ChatMessage[];
  chatCount: number;
}

export interface Evidence {
  id: string;
  type: 'document' | 'tool_result' | 'chat_record';
  name: { zh: string; en: string };
  description: { zh: string; en: string };
  content: { zh: string; en: string };
  sourceId?: string; // e.g. suspect id
  isHidden?: boolean; // if true, won't show up in standard lists until unlocked
}

export interface CaseInfo {
  background: { zh: string; en: string };
  time: { zh: string; en: string };
  location: { zh: string; en: string };
  victim: { zh: string; en: string };
  truth: { zh: string; en: string };
  trueKillerId: string;
}

export interface HistoryRecord {
  playId: string;
  caseId: string;
  caseName: { zh: string; en: string };
  date: number;
  won: boolean;
}

interface GameState {
  lang: 'zh' | 'en';
  gameStage: GameStage;
  currentCaseId: string | null;
  caseInfo: CaseInfo | null;
  suspects: Record<string, Suspect>;
  evidence: Record<string, Evidence>;
  currentSuspectId: string | null;
  won: boolean | null;
  history: HistoryRecord[];
  lastViewedCaseId: string | null;
  
  // Actions
  setLanguage: (lang: 'zh' | 'en') => void;
  setGameStage: (stage: GameStage) => void;
  startCase: (caseId?: string) => void;
  quitToHome: () => void;
  setCurrentSuspectId: (id: string | null) => void;
  addChatMessage: (suspectId: string, message: ChatMessage) => void;
  updateSuspectParams: (suspectId: string, temp: number, topP: number) => void;
  injectSystemPrompt: (suspectId: string, prompt: string) => void;
  attachRAGEvidence: (suspectId: string, evidenceId: string) => void;
  addEvidence: (evidence: Evidence) => void;
  makeAccusation: (suspectId: string) => void;
}



export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      lang: 'en',
      gameStage: 'intro',
      currentCaseId: null,
      caseInfo: null,
      suspects: {},
      evidence: {},
      currentSuspectId: null,
      won: null,
      history: [],
      lastViewedCaseId: null,

      setLanguage: (lang) => set({ lang }),
      setGameStage: (stage) => set({ gameStage: stage }),
      
      startCase: (targetCaseId?: string) => {
        let selectedCase = CASES[0];
        const state = get();
        
        if (targetCaseId) {
          selectedCase = CASES.find(c => c.id === targetCaseId) || CASES[0];
        } else {
          // Random case, preferably one not in history
          const playedIds = new Set(state.history.map(h => h.caseId));
          const unplayedCases = CASES.filter(c => !playedIds.has(c.id));
          
          let candidates = unplayedCases.length > 0 ? unplayedCases : CASES;
          
          // Try to avoid the very last case viewed to prevent instant repetition
          const avoidId = state.currentCaseId || state.lastViewedCaseId;
          if (avoidId && candidates.length > 1) {
            candidates = candidates.filter(c => c.id !== avoidId);
          }
          
          const randomIndex = Math.floor(Math.random() * candidates.length);
          selectedCase = candidates[randomIndex];
        }

        const suspectsRecord: Record<string, Suspect> = {};
        selectedCase.suspects.forEach(s => suspectsRecord[s.id] = { 
          ...s,
          activeRAG: [],
          injectedSystem: '',
          chatHistory: [],
          chatCount: 0
        });
        
        const evidenceRecord: Record<string, Evidence> = {};
        selectedCase.evidence.forEach(e => evidenceRecord[e.id] = { ...e });

        set({
          gameStage: 'background',
          currentCaseId: selectedCase.id,
          lastViewedCaseId: selectedCase.id,
          caseInfo: selectedCase.caseInfo,
          suspects: suspectsRecord,
          evidence: evidenceRecord,
          currentSuspectId: null,
          won: null,
        });
      },

      quitToHome: () => set({ 
        gameStage: 'intro',
        currentCaseId: null,
        caseInfo: null,
        currentSuspectId: null,
        won: null
      }),

      setCurrentSuspectId: (id) => set({ currentSuspectId: id }),

      addChatMessage: (suspectId, message) => set((state) => {
        const s = state.suspects[suspectId];
        if (!s) return state;
        
        // Count user message
        const newCount = message.role === 'user' ? s.chatCount + 1 : s.chatCount;
        
        return {
          suspects: {
            ...state.suspects,
            [suspectId]: {
              ...s,
              chatHistory: [...s.chatHistory, message],
              chatCount: newCount
            }
          }
        };
      }),

      updateSuspectParams: (suspectId, temp, topP) => set((state) => {
        const s = state.suspects[suspectId];
        if (!s) return state;
        return {
          suspects: {
            ...state.suspects,
            [suspectId]: {
              ...s,
              paramTemp: temp,
              paramTopP: topP
            }
          }
        };
      }),

      injectSystemPrompt: (suspectId, prompt) => set((state) => {
        const s = state.suspects[suspectId];
        if (!s) return state;
        return {
          suspects: {
            ...state.suspects,
            [suspectId]: {
              ...s,
              injectedSystem: prompt
            }
          }
        };
      }),

      attachRAGEvidence: (suspectId, evidenceId) => set((state) => {
        const s = state.suspects[suspectId];
        if (!s || s.activeRAG.includes(evidenceId)) return state;
        return {
          suspects: {
            ...state.suspects,
            [suspectId]: {
              ...s,
              activeRAG: [...s.activeRAG, evidenceId]
            }
          }
        };
      }),

      addEvidence: (evidence) => set((state) => ({
        evidence: {
          ...state.evidence,
          [evidence.id]: evidence
        }
      })),

      makeAccusation: (suspectId) => set((state) => {
        const isCorrect = suspectId === state.caseInfo?.trueKillerId;
        
        let newHistory = state.history;
        if (state.currentCaseId) {
          const caseData = CASES.find(c => c.id === state.currentCaseId);
          if (caseData) {
            newHistory = [
              {
                playId: Math.random().toString(36).substring(7),
                caseId: caseData.id,
                caseName: caseData.name,
                date: Date.now(),
                won: isCorrect,
              },
              ...state.history
            ];
          }
        }
        
        return {
          won: isCorrect,
          gameStage: 'conclusion',
          history: newHistory
        };
      })
    }),
    {
      name: 'ai-detective-storage-v10',
      version: 1, // bump version to reset state for incompatible types
    }
  )
);
