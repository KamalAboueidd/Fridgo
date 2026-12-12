import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage, sendMessageStart, sendMessageSuccess, clearChat } from '../store/chatSlice';
import { useToast } from './ui/Toast';
import { getApiUrl } from '../utils/api';
import { Send, Trash2 } from 'lucide-react';
import { useLanguage } from '../hooks/LanguageContext';

export default function ChatBox() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { t, isRtl, language } = useLanguage();
  const { messages, loading, sessionId } = useSelector((state) => state.chat);
  const { items: inventory } = useSelector((state) => state.inventory);
  const { selectedRecipe } = useSelector((state) => state.recipes);

  const [input, setInput] = useState('');
  const messagesContainerRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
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
        },
        body: JSON.stringify({
          message: userMessage,
          recipe: recipePayload,
          session_id: sessionId,
          available_ingredients: availableIngredients,
          history: messages,
          language,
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

      // Seamless portfolio demo response when backend is offline
      setTimeout(() => {
        let replyContent = "Got it! Let me know if you want to substitute any ingredient or move to the next cooking step.";
        const lowerQuery = userMessage.toLowerCase();

        if (lowerQuery.includes('substitute') || lowerQuery.includes('swap') || lowerQuery.includes('replace')) {
          replyContent = "You can substitute Whole Milk with Almond Milk or Oat Milk at a 1:1 ratio. For Truffle Oil, standard olive oil or butter works great.";
        } else if (lowerQuery.includes('step') || lowerQuery.includes('next') || lowerQuery.includes('advance')) {
          if (selectedRecipe && selectedRecipe.steps) {
            replyContent = `Next step: ${selectedRecipe.steps[1] || 'Serve warm and enjoy your meal!'}`;
          } else {
            replyContent = "Select any recipe from the list above, and I will walk you through each step.";
          }
        } else if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
          replyContent = "Hi! Pick a recipe from your suggestions or ask me how to swap ingredients from your fridge.";
        }

        dispatch(sendMessageSuccess({
          id: `msg_res_${Date.now()}`,
          role: 'assistant',
          content: replyContent,
          timestamp: new Date().toISOString()
        }));
      }, 700);
    }
  };

  return (
    <div className={`glass-panel p-4 rounded-2xl flex-1 min-h-0 flex flex-col justify-between ${
      isRtl ? 'text-right' : 'text-left'
    }`}>
      {/* Header */}
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2.5 mb-3 shrink-0 ${
        isRtl ? 'flex-row-reverse' : ''
      }`}>
        <div>
          <h4 className="font-bold text-sm text-white">{t('aiAssistant')}</h4>
          <p className="text-[11px] text-darkMuted">{t('visionModel')}</p>
        </div>

        <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
          {selectedRecipe && (
            <span className="text-xs text-accent font-semibold max-w-[200px] sm:max-w-[260px] truncate">
              {t('cookingActive', { title: selectedRecipe.title })}
            </span>
          )}
          <button
            onClick={() => {
              dispatch(clearChat());
              showToast(t('chatHistoryCleared'), 'info');
            }}
            className="p-1.5 text-darkMuted hover:text-red-500 cursor-pointer transition-colors focus:outline-none"
            title="Clear Chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat messages */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto min-h-0 pr-1 space-y-2.5 mb-3"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div className={`px-4 py-3 rounded-2xl max-w-[85%] text-xs leading-relaxed whitespace-pre-line ${
              msg.role === 'user'
                ? 'bg-accent text-white font-medium'
                : 'bg-slate-100 dark:bg-[#18181B] text-lightText dark:text-zinc-200'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-start justify-start">
            <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-[#18181B] text-xs text-lightMuted dark:text-darkMuted flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      {/* Input Submit */}
      <form onSubmit={handleSend} className={`flex gap-2 pt-2.5 border-t border-white/5 shrink-0 ${
        isRtl ? 'flex-row-reverse' : ''
      }`}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('askAdjustments')}
          className="flex-grow bg-[#18181B] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="px-3.5 py-2.5 bg-accent hover:bg-emerald-600 text-white rounded-xl transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
