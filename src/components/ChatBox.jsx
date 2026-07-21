import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage, sendMessageStart, sendMessageSuccess, clearChat } from '../store/chatSlice';
import { useToast } from './ui/Toast';
import { getApiUrl } from '../utils/api';
import { Send, ChefHat, Trash2 } from 'lucide-react';
import { useLanguage } from '../hooks/LanguageContext';

export default function ChatBox() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { t, isRtl } = useLanguage();
  const { messages, loading, sessionId } = useSelector((state) => state.chat);
  const { items: inventory } = useSelector((state) => state.inventory);
  const { selectedRecipe } = useSelector((state) => state.recipes);

  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');

    dispatch(addMessage({ role: 'user', content: userMessage }));
    dispatch(sendMessageStart());

    const apiUrl = getApiUrl();
    const recipePayload = selectedRecipe ? {
      title: selectedRecipe.title,
      ingredients: [...(selectedRecipe.matchedIngredients || []), ...(selectedRecipe.otherIngredients || [])],
      directions: selectedRecipe.steps || []
    } : null;

    const availableIngredients = inventory.map(item => item.name.toLowerCase());

    try {
      const res = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        body: JSON.stringify({
          message: userMessage,
          recipe: recipePayload,
          session_id: sessionId,
          available_ingredients: availableIngredients,
        }),
      });

      if (!res.ok) {
        throw new Error(`Chat request failed with status ${res.status}`);
      }

      const data = await res.json();
      dispatch(sendMessageSuccess({
        id: `msg_res_${Date.now()}`,
        role: 'assistant',
        content: data?.reply || "I didn't receive a reply from my recipes context.",
        timestamp: new Date().toISOString()
      }));
    } catch (err) {
      console.error('Chat Error:', err);
      
      // Fallback local simulated reply to ensure a smooth offline demo
      setTimeout(() => {
        let replyContent = "I'm checking that adjustment. Let me know if you want to proceed to the next step!";
        const lowerQuery = userMessage.toLowerCase();
        
        if (lowerQuery.includes('substitute') || lowerQuery.includes('swap') || lowerQuery.includes('replace')) {
          replyContent = "Sure! You can substitute Whole Milk for Almond Milk at a 1:1 ratio. For the Truffle Oil, standard olive oil or butter makes a great alternative.";
        } else if (lowerQuery.includes('step') || lowerQuery.includes('next') || lowerQuery.includes('advance')) {
          if (selectedRecipe && selectedRecipe.steps) {
            replyContent = `Perfect. Moving to the next step:\n\n* ${selectedRecipe.steps[1] || 'Serve and enjoy your freshly prepared culinary masterwork!'}`;
          } else {
            replyContent = "Select a recipe from the dashboard, and I will walk you through the cooking steps!";
          }
        } else if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
          replyContent = "Hello! I am your AI recipe navigator. Ready to explore a dish from your scanned list?";
        }

        dispatch(sendMessageSuccess({
          id: `msg_res_${Date.now()}`,
          role: 'assistant',
          content: replyContent,
          timestamp: new Date().toISOString()
        }));
        showToast('Backend offline. Triggered simulated response.', 'info');
      }, 1000);
    }
  };

  return (
    <div className={`glass-panel p-5 rounded-3xl border-lightBorder dark:border-darkBorder flex-grow min-h-[380px] flex flex-col justify-between ${
      isRtl ? 'text-right' : 'text-left'
    }`}>
      <div>
        <div className={`flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-3.5 mb-3.5 ${
          isRtl ? 'flex-row-reverse' : ''
        }`}>
          <div className={`flex items-center space-x-2.5 ${isRtl ? 'space-x-reverse' : ''}`}>
            <div className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
              <ChefHat className="w-4 h-4 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-lightText dark:text-white">{t('aiAssistant')}</h4>
              <p className="text-[9px] text-lightMuted dark:text-darkMuted font-mono">{t('visionModel')}</p>
            </div>
          </div>
          {selectedRecipe && (
            <span className="text-[9px] text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-semibold">
              {t('cookingActive', { title: selectedRecipe.title })}
            </span>
          )}
          <button
            onClick={() => {
              dispatch(clearChat());
              showToast(t('chatHistoryCleared'), 'info');
            }}
            className="p-1.5 rounded-lg border border-lightBorder dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-lightMuted dark:text-darkMuted hover:text-rose-400 cursor-pointer"
            title="Clear Chat Logs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chat messages */}
      <div className="flex-grow overflow-y-auto max-h-[220px] pr-1 space-y-4 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            } ${isRtl && msg.role !== 'user' ? 'flex-row-reverse' : ''}`}
          >
            {msg.role !== 'user' && (
              <div className="w-6 h-6 rounded-md bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
                <ChefHat className="w-3.5 h-3.5 text-accent" />
              </div>
            )}
            <div className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed border ${
              msg.role === 'user'
                ? 'bg-accent/10 border-accent/20 text-accent rounded-tr-none'
                : 'bg-white dark:bg-white/5 border-slate-100 dark:border-white/10 text-lightText dark:text-white rounded-tl-none shadow-sm'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className={`flex items-start gap-2.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <div className="w-6 h-6 rounded-md bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
              <ChefHat className="w-3.5 h-3.5 text-accent animate-pulse" />
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-150 dark:border-white/10 text-xs text-lightMuted dark:text-darkMuted rounded-tl-none flex items-center gap-1">
              <div className="w-1 h-1 bg-accent rounded-full animate-bounce" />
              <div className="w-1 h-1 bg-accent rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-1 h-1 bg-accent rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Submit */}
      <form onSubmit={handleSend} className={`flex gap-2 border-t border-slate-150 dark:border-white/5 pt-3.5 ${
        isRtl ? 'flex-row-reverse' : ''
      }`}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('askAdjustments')}
          className="flex-grow bg-slate-50 dark:bg-white/5 border border-lightBorder dark:border-white/10 rounded-xl p-3 text-xs text-lightText dark:text-white placeholder-lightMuted dark:placeholder-white/35 focus:outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="p-3 bg-accent hover:bg-emerald-600 text-white rounded-xl transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
