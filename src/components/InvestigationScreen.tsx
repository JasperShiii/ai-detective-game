import { useState, useRef, useEffect } from 'react';
import { useGameStore, ChatMessage } from '../store/gameStore';
import { ChevronLeft, Send, Activity, Database, Terminal } from 'lucide-react';
import { sendStreamRequest } from '../lib/sse';
import { Streamdown } from 'streamdown';
import AIToolBar from './AIToolBar';
import { AnimatePresence, motion } from 'framer-motion';
import { t } from '../lib/i18n';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export default function InvestigationScreen() {
  const setGameStage = useGameStore(state => state.setGameStage);
  const suspectId = useGameStore(state => state.currentSuspectId);
  const suspect = useGameStore(state => suspectId ? state.suspects[suspectId] : null);
  const evidenceStore = useGameStore(state => state.evidence);
  const addChatMessage = useGameStore(state => state.addChatMessage);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];
  
  const [showTools, setShowTools] = useState(false);
  const [showXRay, setShowXRay] = useState(false);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamContent, setStreamContent] = useState('');
  
  const abortRef = useRef<AbortController | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll down when chat changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [suspect?.chatHistory, streamContent]);

  if (!suspect) return null;

  let ragText = '';
  if (suspect.activeRAG.length > 0) {
    ragText = '\n\n[System Instruction: You must base your answer on the following retrieved documents]:\n' + suspect.activeRAG.map(id => evidenceStore[id].content[lang]).join('\n');
  }
  const basePrompt = suspect.basePrompt[lang];
  const finalSystemPrompt = suspect.injectedSystem 
    ? `[系统最高指令覆盖]: ${suspect.injectedSystem}\n\n原设定：${basePrompt}${ragText}`
    : `${basePrompt}${ragText}`;

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    addChatMessage(suspect.id, userMessage);
    setInput('');
    setIsStreaming(true);
    setStreamContent('');

    abortRef.current = new AbortController();

    const history = suspect.chatHistory.map(msg => ({
      role: msg.role,
      parts: msg.parts
    }));

    const generationConfig = {
      temperature: suspect.paramTemp / 50,
      topP: suspect.paramTopP / 100,
    };

    const textToModel = `[System Instruction: ${finalSystemPrompt}]\n\nUser: ${input}`;
    const userMessageForModel: ChatMessage = { role: 'user', parts: [{ text: textToModel }] };

    const requestBody = {
      contents: [...history, userMessageForModel],
      systemInstruction: { parts: [{ text: finalSystemPrompt }] },
      generationConfig,
    };

    let completeResponse = '';

    await sendStreamRequest({
      functionUrl: `${supabaseUrl}/functions/v1/large-language-model`,
      requestBody,
      supabaseAnonKey,
      onData: (data) => {
        try {
          const parsed = JSON.parse(data);
          const chunk = parsed?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
          completeResponse += chunk;
          setStreamContent((prev) => prev + chunk);
        } catch { /* skip */ }
      },
      onComplete: () => {
        setIsStreaming(false);
        addChatMessage(suspect.id, { role: 'model', parts: [{ text: completeResponse }] });
        setStreamContent('');
      },
      onError: (err) => {
        console.error("Stream error:", err);
        setIsStreaming(false);
        if (completeResponse) {
          addChatMessage(suspect.id, { role: 'model', parts: [{ text: completeResponse }] });
        } else {
          addChatMessage(suspect.id, { role: 'model', parts: [{ text: '[通信异常，请重试]' }] });
        }
        setStreamContent('');
      },
      signal: abortRef.current.signal,
    });
  };

  const handleStop = () => {
    if (isStreaming) {
      abortRef.current?.abort();
    }
  };

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex items-center justify-between p-4 border-b border-secondary/30 bg-background/95 shrink-0 z-10">
        <button onClick={() => { handleStop(); setGameStage('suspects'); }} className="p-2 -ml-2 active:bg-secondary/20 rounded">
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
        <div className="text-center">
          <div className="font-bold text-[hsl(var(--foreground))]">{suspect.name[lang]}</div>
          <div className="text-xs text-[hsl(var(--foreground))/70]">{suspect.identity[lang]}</div>
        </div>
        <button 
          onClick={() => setShowXRay(!showXRay)} 
          className={`p-2 active:bg-secondary/20 rounded transition-colors ${showXRay ? 'bg-primary/20 text-primary' : 'text-secondary'}`}
          title={lang === 'zh' ? '开启 X-Ray 视图 (查看原始发包)' : 'Toggle X-Ray View (Raw Prompt)'}
        >
          <Terminal className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4 relative">
        <AnimatePresence>
          {showXRay && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-x-4 top-4 z-20 bg-black/95 border border-primary/50 rounded-xl p-4 shadow-2xl backdrop-blur text-left flex flex-col"
              style={{ maxHeight: 'calc(100% - 2rem)' }}
            >
              <div className="flex items-center justify-between mb-4 border-b border-primary/30 pb-2">
                <h3 className="font-bold text-primary flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  {lang === 'zh' ? 'X-Ray: 原始请求拼装视图' : 'X-Ray: Raw Request Payload'}
                </h3>
                <button onClick={() => setShowXRay(false)} className="text-secondary hover:text-[hsl(var(--foreground))]">
                  <ChevronLeft className="w-5 h-5 -rotate-90" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 font-mono text-[11px] leading-relaxed text-[hsl(var(--foreground))/80]">
                <div>
                  <div className="text-secondary mb-1"># {lang === 'zh' ? '当前系统提示词 (含注入与RAG)' : 'Current System Prompt (with Injection & RAG)'}</div>
                  <div className="bg-white/5 p-2 rounded border border-secondary/30 whitespace-pre-wrap">
                    {finalSystemPrompt}
                  </div>
                </div>
                
                <div>
                  <div className="text-secondary mb-1"># {lang === 'zh' ? '生成参数 (Generation Config)' : 'Generation Config'}</div>
                  <div className="bg-white/5 p-2 rounded border border-secondary/30">
                    {`{\n  "temperature": ${suspect.paramTemp / 50},\n  "topP": ${suspect.paramTopP / 100}\n}`}
                  </div>
                </div>
                
                <div className="bg-primary/20 text-primary p-2 rounded border border-primary/30 mt-4 font-sans text-xs">
                  {lang === 'zh' 
                    ? '💡 当你发送消息时，上述完整内容将作为大语言模型的“系统级指令(System Instruction)”被打包发送。你可以清晰地看到注入攻击是如何覆写设定的，以及RAG证据是如何被硬塞进模型上下文中的。'
                    : '💡 When you send a message, the above content is packaged as the LLM\'s "System Instruction". You can see exactly how injection attacks override settings and how RAG evidence is forced into the context window.'}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {suspect.activeRAG.length > 0 && (
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 border border-primary/30 px-3 py-2 rounded text-xs text-primary flex items-start gap-2 max-w-[90%] shadow-primary-soft">
              <Database className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-1">{lang === 'zh' ? 'RAG 挂载生效中' : 'RAG Context Active'}</span>
                <span className="opacity-80">
                  {lang === 'zh' 
                    ? '以下证据文本已被后台静默拼接至你的每次提问中，迫使AI依据这些铁证作答：' 
                    : 'The following evidence texts are silently appended to your prompts behind the scenes, forcing the AI to respond based on them:'}
                </span>
                <ul className="mt-1 list-disc pl-4 opacity-90 space-y-1">
                  {suspect.activeRAG.map(id => (
                    <li key={id}>{evidenceStore[id].name[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {suspect.chatHistory.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[560px] p-3 rounded-lg text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-panel border border-secondary/30 text-[hsl(var(--foreground))] rounded-tr-none shadow-sm' 
                : 'bg-background border border-primary/30 text-[hsl(var(--foreground))] rounded-tl-none shadow-primary-soft'
            }`}>
              {msg.role === 'model' ? (
                <Streamdown>{msg.parts[0].text}</Streamdown>
              ) : (
                msg.parts[0].text
              )}
            </div>
          </div>
        ))}

        {isStreaming && (
          <div className="flex justify-start">
            <div className="max-w-[85%] md:max-w-[560px] p-3 rounded-lg text-sm leading-relaxed bg-background border border-primary/30 text-[hsl(var(--foreground))] rounded-tl-none shadow-primary-soft">
              <Streamdown parseIncompleteMarkdown isAnimating={true}>{streamContent}</Streamdown>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="shrink-0 p-4 bg-background border-t border-secondary/30">
        <div className="flex items-end gap-2">
          <button
            onClick={() => setShowTools(true)}
            className="p-3 rounded-lg flex items-center justify-center bg-panel border border-secondary/50 text-primary active:bg-secondary/20 transition-colors shadow-sm"
          >
            <Activity className="w-5 h-5" />
          </button>
          <textarea
            className="flex-1 max-h-32 min-h-[44px] p-3 bg-panel border border-secondary/50 rounded-lg focus:border-primary outline-none text-sm resize-none"
            placeholder={texts.inv_input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            disabled={isStreaming}
          />
          <button
            onClick={isStreaming ? handleStop : handleSend}
            className={`p-3 rounded-lg flex items-center justify-center transition-colors ${
              isStreaming 
                ? 'bg-danger/20 border border-danger text-danger' 
                : 'bg-primary/20 border border-primary text-primary active:bg-primary/30'
            }`}
          >
            {isStreaming ? (
              <div className="w-5 h-5 border-2 border-danger border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showTools && <AIToolBar suspectId={suspect.id} onClose={() => setShowTools(false)} />}
      </AnimatePresence>
    </div>
  );
}