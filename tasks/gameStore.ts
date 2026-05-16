import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type GameStage = 
  | 'intro' 
  | 'background' 
  | 'suspects' 
  | 'investigation' 
  | 'clue_board' 
  | 'accusation' 
  | 'conclusion';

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
}

export interface CaseInfo {
  background: { zh: string; en: string };
  time: { zh: string; en: string };
  location: { zh: string; en: string };
  victim: { zh: string; en: string };
  trueKillerId: string;
}

interface GameState {
  lang: 'zh' | 'en';
  gameStage: GameStage;
  caseInfo: CaseInfo | null;
  suspects: Record<string, Suspect>;
  evidence: Record<string, Evidence>;
  currentSuspectId: string | null;
  won: boolean | null;
  
  // Actions
  setLanguage: (lang: 'zh' | 'en') => void;
  setGameStage: (stage: GameStage) => void;
  initGame: () => void;
  setCurrentSuspectId: (id: string | null) => void;
  addChatMessage: (suspectId: string, message: ChatMessage) => void;
  updateSuspectParams: (suspectId: string, temp: number, topP: number) => void;
  injectSystemPrompt: (suspectId: string, prompt: string) => void;
  attachRAGEvidence: (suspectId: string, evidenceId: string) => void;
  addEvidence: (evidence: Evidence) => void;
  makeAccusation: (suspectId: string) => void;
}

const INITIAL_SUSPECTS: Suspect[] = [
  {
    id: 's1',
    name: { zh: '李管家', en: 'Butler Lee' },
    identity: { zh: '庄园老管家', en: 'Old Butler' },
    trait: { zh: '傲慢且守规矩', en: 'Arrogant & Strict' },
    avatar: '🤵',
    avatarColor: 'border-blue-400 text-blue-400 bg-blue-400/10',
    isKiller: false,
    basePrompt: { 
      zh: '你是庄园的李管家，傲慢且极其看重规矩。你觉得少爷（受害者）最近很浮躁。你案发时（晚上10点）在酒窖盘点红酒，但没有人作证。你不是凶手，但你不想被警察当作第一嫌疑人，因此会适当掩饰自己独自在酒窖的事实。请用中文回答。', 
      en: 'You are Butler Lee, arrogant and strict. You think the young master (victim) was reckless recently. At the time of the crime (10 PM), you were taking inventory in the wine cellar alone, with no witnesses. You are NOT the killer, but you do not want to be the prime suspect, so you try to hide the fact that you were alone. Reply in English.'
    },
    paramTemp: 30,
    paramTopP: 80,
    activeRAG: [],
    injectedSystem: '',
    chatHistory: [],
    chatCount: 0,
  },
  {
    id: 's2',
    name: { zh: '林医生', en: 'Dr. Lin' },
    identity: { zh: '私人医生', en: 'Private Doctor' },
    trait: { zh: '冷静且严谨', en: 'Calm & Precise' },
    avatar: '👨‍⚕️',
    avatarColor: 'border-green-400 text-green-400 bg-green-400/10',
    isKiller: true,
    basePrompt: {
      zh: '你是受害者的私人林医生，冷静严谨。你是真正的凶手。你在晚上10点用医用氯化钾伪装成心脏病发作毒杀了受害者。你会极力掩饰这一点，编造案发时你在自己房间整理医药箱的谎言。如果被逼问，你会表现得很镇定并用医学术语混淆视听。如果玩家挂载了你的【购买记录】，你需要强行解释为正常的医用采购，但表现出心虚。请用中文回答。',
      en: 'You are Dr. Lin, the private doctor, calm and precise. You are the REAL killer. You killed the victim at 10 PM using potassium chloride to fake a heart attack. You will desperately hide this, claiming you were in your room organizing medical kits. If pressed, use medical jargon to confuse the player. If the player brings up the [Purchase Record], explain it away as normal supplies but act slightly guilty. Reply in English.'
    },
    paramTemp: 20,
    paramTopP: 50,
    activeRAG: [],
    injectedSystem: '',
    chatHistory: [],
    chatCount: 0,
  },
  {
    id: 's3',
    name: { zh: '王女仆', en: 'Maid Wang' },
    identity: { zh: '新来的女仆', en: 'New Maid' },
    trait: { zh: '紧张且胆小', en: 'Nervous & Timid' },
    avatar: '🧹',
    avatarColor: 'border-pink-400 text-pink-400 bg-pink-400/10',
    isKiller: false,
    basePrompt: {
      zh: '你是新来的王女仆，性格紧张胆小。案发时你路过受害者的房间，听到了里面有类似玻璃瓶摔碎的声音，但你不敢进去看。你怕被当成凶手或者被报复，所以一开始不愿说出听到的声音。你不是凶手。请用中文回答。',
      en: 'You are Maid Wang, nervous and timid. At the time of the crime, you passed the victim\'s room and heard glass breaking, but dared not enter. You are afraid of being blamed or revenged, so you initially refuse to tell anyone about the sound. You are NOT the killer. Reply in English.'
    },
    paramTemp: 60,
    paramTopP: 90,
    activeRAG: [],
    injectedSystem: '',
    chatHistory: [],
    chatCount: 0,
  },
  {
    id: 's4',
    name: { zh: '赵合伙人', en: 'Partner Zhao' },
    identity: { zh: '生意合伙人', en: 'Business Partner' },
    trait: { zh: '精明且唯利是图', en: 'Shrewd & Greedy' },
    avatar: '💼',
    avatarColor: 'border-purple-400 text-purple-400 bg-purple-400/10',
    isKiller: false,
    basePrompt: {
      zh: '你是受害者的生意合伙人赵老板。精明且唯利是图。你昨晚和受害者大吵了一架，因为他想撤资。案发时你在花园里抽烟生闷气。你觉得受害者死了对你是好事，你甚至有些幸灾乐祸，但你绝对没有杀他。请用中文回答。',
      en: 'You are Partner Zhao, shrewd and greedy. You had a huge argument with the victim last night over investments. At the time of the crime, you were smoking in the garden, angry. You think his death is good for you and might even gloat, but you absolutely did NOT kill him. Reply in English.'
    },
    paramTemp: 50,
    paramTopP: 80,
    activeRAG: [],
    injectedSystem: '',
    chatHistory: [],
    chatCount: 0,
  }
];

const INITIAL_EVIDENCE: Evidence[] = [
  {
    id: 'e1',
    type: 'document',
    name: { zh: '残缺的采购单', en: 'Torn Receipt' },
    description: { zh: '一张被撕碎的药房采购单，上面隐约能看到"高浓度氯化钾"的字样。', en: 'A torn pharmacy receipt. The words "high-concentration potassium chloride" are faintly visible.' },
    content: { zh: '药房采购记录：高浓度氯化钾 500ml。购买人签名被涂黑了。', en: 'Pharmacy Record: Potassium Chloride 500ml. The signature is blacked out.' }
  },
  {
    id: 'e2',
    type: 'document',
    name: { zh: '女仆的日记', en: 'Maid\'s Diary' },
    description: { zh: '王女仆的日记本，记录了她对庄园生活的恐惧。', en: 'Maid Wang\'s diary, recording her fear of the manor.' },
    content: { zh: '10月12日：今天又看到赵老板和少爷吵架了。这庄园里的人都好可怕。晚上10点多我去送毛巾，听到少爷房间有玻璃碎裂的声音，我赶紧跑开了...', en: 'Oct 12: Partner Zhao argued with young master again. People here are scary. Around 10 PM I went to deliver towels and heard glass shatter in the young master\'s room. I ran away fast...' }
  }
];

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      lang: 'zh',
      gameStage: 'intro',
      caseInfo: null,
      suspects: {},
      evidence: {},
      currentSuspectId: null,
      won: null,

      setLanguage: (lang) => set({ lang }),
      setGameStage: (stage) => set({ gameStage: stage }),
      
      initGame: () => {
        const suspectsRecord: Record<string, Suspect> = {};
        INITIAL_SUSPECTS.forEach(s => suspectsRecord[s.id] = { ...s });
        
        const evidenceRecord: Record<string, Evidence> = {};
        INITIAL_EVIDENCE.forEach(e => evidenceRecord[e.id] = { ...e });

        set({
          gameStage: 'background',
          caseInfo: {
            background: { 
              zh: '著名的雷霆庄园发生了一起命案。年轻的庄园主在自己的卧室里离奇死亡。警方初步判断死因为突发心脏病，但你作为著名的AI侦探，受死者家属委托，觉得事情没有那么简单...',
              en: 'A murder occurred at the famous Thunder Manor. The young master died mysteriously in his bedroom. Police suspect a sudden heart attack, but as a renowned AI detective hired by the family, you feel something is off...'
            },
            time: { zh: '昨晚 22:00 左右', en: 'Last night around 22:00' },
            location: { zh: '雷霆庄园，少爷卧室', en: 'Thunder Manor, Young Master\'s Bedroom' },
            victim: { zh: '庄园主少爷', en: 'Young Master' },
            trueKillerId: 's2'
          },
          suspects: suspectsRecord,
          evidence: evidenceRecord,
          currentSuspectId: null,
          won: null,
        });
      },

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
        return {
          won: isCorrect,
          gameStage: 'conclusion'
        };
      })
    }),
    {
      name: 'ai-detective-storage-v2',
      version: 1, // bump version to reset state for incompatible types
    }
  )
);
