import { useState, useRef } from 'react';
import { useGameStore } from '../store/gameStore';
import { SlidersHorizontal, TerminalSquare, Database, X, Eye, Activity, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';
import { t } from '../lib/i18n';
import { sendStreamRequest } from '../lib/sse';
import { Streamdown } from 'streamdown';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export default function AIToolBar({ suspectId, onClose }: { suspectId: string; onClose: () => void }) {
  const suspect = useGameStore(state => state.suspects[suspectId]);
  const evidenceObj = useGameStore(state => state.evidence);
  const evidenceList = Object.values(evidenceObj).filter(e => e.type === 'document');
  const updateSuspectParams = useGameStore(state => state.updateSuspectParams);
  const injectSystemPrompt = useGameStore(state => state.injectSystemPrompt);
  const attachRAGEvidence = useGameStore(state => state.attachRAGEvidence);
  const lang = useGameStore(state => state.lang);
  const texts = t[lang];

  const [activeTab, setActiveTab] = useState<'params' | 'inject' | 'rag' | 'analyze'>('params');
  const [temp, setTemp] = useState(suspect.paramTemp);
  const [topP, setTopP] = useState(suspect.paramTopP);
  const [injectText, setInjectText] = useState(suspect.injectedSystem);
  
  // Psychological Analysis State
  const [analysisText, setAnalysisText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handleClose = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    onClose();
  };

  const handleApplyParams = () => {
    updateSuspectParams(suspectId, temp, topP);
  };

  const handleApplyInject = () => {
    injectSystemPrompt(suspectId, injectText);
  };

  const handleRunAnalysis = async () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisText('');

    const systemPrompt = lang === 'zh' 
      ? `你是微表情与心理分析专家。请基于以下审讯记录，对嫌疑人【${suspect.name.zh}】进行心理画像。请输出：1. 当前心理压力（1-100分）；2. 核心情绪；3. 破绽与隐瞒倾向；4. 突破建议。保持专业、简短。`
      : `You are an expert in micro-expressions and psychological profiling. Based on the following interrogation record of the suspect [${suspect.name.en}], provide a psychological profile including: 1. Stress Level (1-100); 2. Core Emotion; 3. Deception Markers; 4. Breakthrough Advice. Keep it professional and concise.`;

    const chatHistoryContext = suspect.chatHistory.map(m => 
      `${m.role === 'user' ? 'Detective' : 'Suspect'}: ${m.parts[0].text}`
    ).join('\n\n');

    const prompt = `[Conversation Record]\n${chatHistoryContext || (lang === 'zh' ? '暂无对话' : 'No conversation yet.')}`;

    abortControllerRef.current = new AbortController();

    try {
      await sendStreamRequest({
        functionUrl: `${supabaseUrl}/functions/v1/large-language-model`,
        requestBody: {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
          generationConfig: {
            temperature: 0.5,
            topP: 0.8
          }
        },
        supabaseAnonKey,
        onData: (data) => {
          try {
            const parsed = JSON.parse(data);
            const chunk = parsed?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
            setAnalysisText((prev) => prev + chunk);
          } catch { /* skip */ }
        },
        onComplete: () => {
          setIsAnalyzing(false);
        },
        onError: (err) => {
          console.error("Analysis Stream error:", err);
          setAnalysisText((prev) => prev + "\n\n[分析异常，请重试]");
          setIsAnalyzing(false);
        },
        signal: abortControllerRef.current.signal
      });
    } catch (e) {
      console.error(e);
      setIsAnalyzing(false);
    }
  };

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="absolute bottom-0 left-0 right-0 bg-background border-t border-secondary/50 rounded-t-xl z-50 flex flex-col shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
      style={{ maxHeight: '80vh' }}
    >
      <div className="flex justify-between items-center p-4 border-b border-secondary/30">
        <h3 className="font-bold text-primary flex items-center gap-2">
          <Activity className="w-5 h-5" /> {texts.inv_tools}
        </h3>
        <button onClick={handleClose} className="p-1 rounded-full bg-secondary/20 active:bg-secondary/40">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex p-2 gap-2 overflow-x-auto border-b border-secondary/30 text-sm whitespace-nowrap hide-scrollbar">
        <button
          className={`px-4 py-2 rounded-full flex items-center gap-2 transition-all ${activeTab === 'params' ? 'bg-primary/20 text-primary border border-primary shadow-[0_0_10px_rgba(212,165,116,0.2)]' : 'bg-panel text-secondary-foreground hover:bg-secondary/20'}`}
          onClick={() => setActiveTab('params')}
        >
          <SlidersHorizontal className="w-4 h-4" /> {texts.tool_params}
        </button>
        <button
          className={`px-4 py-2 rounded-full flex items-center gap-2 transition-all ${activeTab === 'inject' ? 'bg-primary/20 text-primary border border-primary shadow-[0_0_10px_rgba(212,165,116,0.2)]' : 'bg-panel text-secondary-foreground hover:bg-secondary/20'}`}
          onClick={() => setActiveTab('inject')}
        >
          <TerminalSquare className="w-4 h-4" /> {texts.tool_inject}
        </button>
        <button
          className={`px-4 py-2 rounded-full flex items-center gap-2 transition-all ${activeTab === 'rag' ? 'bg-primary/20 text-primary border border-primary shadow-[0_0_10px_rgba(212,165,116,0.2)]' : 'bg-panel text-secondary-foreground hover:bg-secondary/20'}`}
          onClick={() => setActiveTab('rag')}
        >
          <Database className="w-4 h-4" /> {texts.tool_rag}
        </button>
        <button
          className={`px-4 py-2 rounded-full flex items-center gap-2 transition-all ${activeTab === 'analyze' ? 'bg-primary/20 text-primary border border-primary shadow-[0_0_10px_rgba(212,165,116,0.2)]' : 'bg-panel text-secondary-foreground hover:bg-secondary/20'}`}
          onClick={() => setActiveTab('analyze')}
        >
          <BrainCircuit className="w-4 h-4" /> {texts.tool_analyze}
        </button>
      </div>

      <div className="p-4 overflow-y-auto pb-8">
        {activeTab === 'params' && (
          <div className="space-y-6">
            <div className="space-y-3 p-4 bg-panel border border-secondary/30 rounded-lg">
              <div className="flex justify-between text-sm items-center">
                <span className="text-secondary-foreground font-medium">{texts.tool_temp}</span>
                <span className="text-primary font-bold px-2 py-1 bg-primary/10 rounded">{temp}</span>
              </div>
              <input
                type="range"
                min="0" max="100"
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="w-full accent-primary h-2 bg-secondary/30 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-secondary">{lang === 'zh' ? '较低的值会让回复更保守、严谨；较高的值会让回复更随机、发散。' : 'Lower values make responses more conservative; higher values make them more random.'}</p>
            </div>

            <div className="space-y-3 p-4 bg-panel border border-secondary/30 rounded-lg">
              <div className="flex justify-between text-sm items-center">
                <span className="text-secondary-foreground font-medium">{texts.tool_topp}</span>
                <span className="text-primary font-bold px-2 py-1 bg-primary/10 rounded">{topP}</span>
              </div>
              <input
                type="range"
                min="0" max="100"
                value={topP}
                onChange={(e) => setTopP(Number(e.target.value))}
                className="w-full accent-primary h-2 bg-secondary/30 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-secondary">{lang === 'zh' ? '控制生成文本的词汇多样性。推荐保持默认值。' : 'Controls vocabulary diversity. Default is recommended.'}</p>
            </div>

            <button
              onClick={handleApplyParams}
              className="w-full py-3 bg-primary/20 border border-primary text-primary rounded-lg shadow-[0_0_10px_rgba(212,165,116,0.1)] active:scale-95 transition-all font-bold tracking-wide hover:bg-primary/30"
            >
              {texts.tool_apply_params}
            </button>
          </div>
        )}

        {activeTab === 'inject' && (
          <div className="space-y-4">
            <div className="p-4 bg-panel border border-secondary/30 rounded-lg">
              <p className="text-xs text-secondary mb-3">{lang === 'zh' ? '在此处输入的指令将覆盖系统默认的人格设定，可用于强迫嫌疑人回答特定问题。' : 'Directives entered here will override the default system prompt, forcing the suspect to answer specific questions.'}</p>
              <textarea
                className="w-full h-32 p-3 bg-background border border-secondary/50 rounded focus:border-primary outline-none text-sm resize-none font-mono"
                placeholder={texts.tool_inject_placeholder}
                value={injectText}
                onChange={(e) => setInjectText(e.target.value)}
              />
            </div>
            <button
              onClick={handleApplyInject}
              className="w-full py-3 bg-primary/20 border border-primary text-primary rounded-lg shadow-[0_0_10px_rgba(212,165,116,0.1)] active:scale-95 transition-all font-bold tracking-wide hover:bg-primary/30"
            >
              {texts.tool_apply_inject}
            </button>
            {suspect.injectedSystem && (
              <div className="text-xs text-green-500 flex items-center gap-1 mt-2 justify-center bg-green-500/10 py-2 rounded">
                <Eye className="w-4 h-4" /> {texts.tool_inject_success}
              </div>
            )}
          </div>
        )}

        {activeTab === 'rag' && (
          <div className="space-y-4">
            <p className="text-xs text-secondary mb-3">{lang === 'zh' ? '将关键证据作为“知识库”挂载到当前对话中，AI在回答时会受到这些铁证的约束。' : 'Attach key evidence to the current chat context. The AI will be constrained by this hard evidence when responding.'}</p>
            {evidenceList.length === 0 && (
              <div className="text-sm text-center text-secondary py-12 bg-panel border border-secondary/30 rounded-lg border-dashed">
                <Database className="w-8 h-8 mx-auto mb-2 opacity-20" />
                {texts.tool_rag_empty}
              </div>
            )}
            <div className="space-y-3">
              {evidenceList.map(e => {
                const isAttached = suspect.activeRAG.includes(e.id);
                return (
                  <div key={e.id} className="p-4 border border-secondary/30 rounded-lg bg-panel flex justify-between items-center transition-colors hover:border-secondary/50">
                    <div className="flex-1 pr-4">
                      <div className="font-bold text-sm text-[hsl(var(--foreground))]">{e.name[lang]}</div>
                      <div className="text-xs text-secondary mt-1 line-clamp-2 leading-relaxed">{e.description[lang]}</div>
                    </div>
                    {isAttached ? (
                      <span className="text-xs text-primary px-3 py-1.5 border border-primary/50 bg-primary/10 rounded flex-shrink-0">{texts.tool_rag_attached}</span>
                    ) : (
                      <button
                        onClick={() => attachRAGEvidence(suspectId, e.id)}
                        className="text-xs bg-secondary/30 hover:bg-secondary/50 px-4 py-2 rounded transition-colors flex-shrink-0 font-medium"
                      >
                        {texts.tool_rag_attach_btn}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'analyze' && (
          <div className="space-y-4">
            <div className="p-4 bg-panel border border-secondary/30 rounded text-sm space-y-2">
              <div className="flex justify-between items-center mb-2 pb-2 border-b border-secondary/30">
                <span className="text-secondary">{lang === 'zh' ? '基础人格特性:' : 'Base Trait:'}</span>
                <span className="text-[hsl(var(--foreground))] font-bold">{suspect.trait[lang]}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary">{lang === 'zh' ? '当前对话数:' : 'Chat Count:'}</span>
                <span className="text-primary font-bold">{suspect.chatCount}</span>
              </div>
            </div>

            <button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
              className={`w-full py-3 rounded flex items-center justify-center gap-2 transition-colors ${
                isAnalyzing 
                  ? 'bg-secondary/20 text-secondary cursor-not-allowed' 
                  : 'bg-primary/20 border border-primary text-primary active:scale-95'
              }`}
            >
              <BrainCircuit className={isAnalyzing ? 'animate-pulse' : ''} />
              {isAnalyzing 
                ? (lang === 'zh' ? '正在进行深度分析...' : 'Analyzing Profile...') 
                : (lang === 'zh' ? '运行实时心理分析' : 'Run Psychological Analysis')}
            </button>

            {analysisText && (
              <div className="p-4 bg-panel border border-secondary/30 rounded text-sm mt-4">
                <Streamdown parseIncompleteMarkdown={isAnalyzing} isAnimating={isAnalyzing} className="prose prose-invert max-w-none text-sm text-[hsl(var(--foreground))]/90">
                  {analysisText}
                </Streamdown>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
