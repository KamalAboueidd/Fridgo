import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addItem } from '../../store/inventorySlice';
import { selectRecipe } from '../../store/recipesSlice';
import { addMessage } from '../../store/chatSlice';
import Layout from '../../components/Layout';
import { useLanguage } from '../../hooks/LanguageContext';
import { getApiUrl } from '../../utils/api';
import { Search, Flame, Plus, Check, Shuffle, Trash2, ExternalLink, X, Clock } from 'lucide-react';

const QUICK_FOODS = [
  { label: 'Chicken Breast', query: 'Chicken Breast' },
  { label: 'Eggs', query: 'Eggs' },
  { label: 'Oats', query: 'Oats' },
  { label: 'Avocado', query: 'Avocado' },
  { label: 'Greek Yogurt', query: 'Greek Yogurt' },
  { label: 'Banana', query: 'Banana' },
  { label: 'Barcode: Barilla Pasta', query: '8076800195057' },
  { label: 'Barcode: Nutella', query: '3017620422003' },
];

const QUICK_MEALS = [
  'Pasta',
  'Chicken',
  'Salmon',
  'Salad',
  'Omelette',
  'Curry',
];

export default function NutritionPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: inventory } = useSelector((state) => state.inventory);
  const { isRtl, language } = useLanguage();

  const [activeTab, setActiveTab] = useState('recommend'); // 'recommend' | 'calories' | 'meals'
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  // Recommend tab state
  const [mealTime, setMealTime] = useState('lunch');
  const [setting, setSetting] = useState('home');
  const [mood, setMood] = useState('balanced');
  const [contextNote, setContextNote] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [recError, setRecError] = useState('');
  const [recLoading, setRecLoading] = useState(false);

  // Calories tab state
  const [foods, setFoods] = useState([]);
  const [mealTray, setMealTray] = useState([]);
  const [addedToFridgeIds, setAddedToFridgeIds] = useState({});

  // Meals tab state
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);

  useEffect(() => {
    document.title = language === 'en'
      ? 'Fridgo | Nutrition & Calories Explorer'
      : 'Fridgo | حاسبة السعرات ومستكشف الوجبات';
  }, [language]);

  const fetchFoods = async (searchTerm) => {
    setLoading(true);
    try {
      const apiUrl = getApiUrl();
      const res = await fetch(
        `${apiUrl}/api/nutrition?mode=food&q=${encodeURIComponent(searchTerm || 'chicken breast')}`
      );
      const data = await res.json();
      if (data?.success && Array.isArray(data.items)) {
        setFoods(data.items);
      } else {
        setFoods([]);
      }
    } catch {
      setFoods([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMeals = async (searchTerm, random = false) => {
    setLoading(true);
    try {
      const apiUrl = getApiUrl();
      const url = random
        ? `${apiUrl}/api/nutrition?mode=random-meal`
        : `${apiUrl}/api/nutrition?mode=meals&q=${encodeURIComponent(searchTerm || 'chicken')}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data?.success && Array.isArray(data.meals)) {
        setMeals(data.meals);
        if (random && data.meals[0]) {
          setSelectedMeal(data.meals[0]);
        }
      } else {
        setMeals([]);
      }
    } catch {
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async (e) => {
    if (e) e.preventDefault();
    setRecLoading(true);
    setRecError('');
    try {
      const apiUrl = getApiUrl();
      const res = await fetch(`${apiUrl}/api/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mealTime,
          setting,
          mood,
          note: contextNote,
          available_ingredients: inventory.map((i) => i.name),
          language,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Could not generate recommendations');
      }
      setRecommendations(data.recommendations || []);
    } catch (err) {
      setRecError(
        isRtl
          ? 'تعذر تحميل الترشيحات حالياً. تأكد من إعداد GEMINI_API_KEY على Vercel.'
          : 'Could not load recommendations right now. Verify GEMINI_API_KEY is configured.'
      );
    } finally {
      setRecLoading(false);
    }
  };

  const handleCookRecommendation = (rec) => {
    dispatch(selectRecipe({
      id: rec.id,
      title: rec.title,
      description: rec.description,
      matchPercent: 95,
      prepTime: rec.prepTime,
      calories: rec.calories,
      image: rec.image,
      matchedIngredients: rec.matchedIngredients || [],
      otherIngredients: rec.otherIngredients || [],
      steps: rec.steps || [],
    }));
    dispatch(addMessage({
      role: 'assistant',
      content: isRtl
        ? `اخترت لك "${rec.title}" (${rec.calories}). الخطوة الأولى: ${rec.steps?.[0] || 'جهّز المكونات.'}`
        : `Loaded "${rec.title}" (${rec.calories}). First step: ${rec.steps?.[0] || 'Prepare your ingredients.'}`,
    }));
    navigate('/detect');
  };

  useEffect(() => {
    if (activeTab === 'recommend' && recommendations.length === 0) {
      fetchRecommendations();
    } else if (activeTab === 'calories' && foods.length === 0) {
      fetchFoods('oats');
    } else if (activeTab === 'meals' && meals.length === 0) {
      fetchMeals('pasta');
    }
  }, [activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (activeTab === 'calories') {
      fetchFoods(query.trim());
    } else {
      fetchMeals(query.trim());
    }
  };

  const addToMealTray = (food) => {
    setMealTray((prev) => [...prev, { ...food, trayId: `${food.id}_${Date.now()}` }]);
  };

  const removeFromMealTray = (trayId) => {
    setMealTray((prev) => prev.filter((item) => item.trayId !== trayId));
  };

  const handleAddToFridge = (food) => {
    dispatch(addItem({
      name: food.name,
      category: 'Other',
      quantity: food.serving || '100g',
    }));
    setAddedToFridgeIds((prev) => ({ ...prev, [food.id]: true }));
  };

  const totals = mealTray.reduce(
    (acc, item) => ({
      kcal: acc.kcal + (item.kcal || 0),
      protein: acc.protein + (item.protein || 0),
      carbs: acc.carbs + (item.carbs || 0),
      fat: acc.fat + (item.fat || 0),
    }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <Layout>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-16 flex flex-col space-y-6 flex-grow">

        {/* Header */}
        <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
          isRtl ? 'sm:flex-row-reverse text-right' : 'text-left'
        }`}>
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-lightText dark:text-white">
              {isRtl ? 'السعرات الحرارية واستكشاف الوجبات' : 'Nutrition & Meal Explorer'}
            </h1>
            <p className="text-xs text-lightMuted dark:text-darkMuted mt-1">
              {isRtl
                ? 'ابحث عن أي طعام لمعرفة سعراته وقيمته الغذائية، أو استكشف وصفات عالمية مجانية.'
                : 'Search any food to inspect calories and macros, build a meal total, or explore global dishes.'}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#121214] p-1 rounded-2xl">
            <button
              onClick={() => setActiveTab('recommend')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'recommend'
                  ? 'bg-accent text-white'
                  : 'text-darkMuted hover:text-white'
              }`}
            >
              {isRtl ? 'ترشيحات لك' : 'Meal Picks'}
            </button>
            <button
              onClick={() => {
                setActiveTab('calories');
                setQuery('');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'calories'
                  ? 'bg-accent text-white'
                  : 'text-darkMuted hover:text-white'
              }`}
            >
              {isRtl ? 'حاسبة السعرات' : 'Calorie Lookup'}
            </button>
            <button
              onClick={() => {
                setActiveTab('meals');
                setQuery('');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'meals'
                  ? 'bg-accent text-white'
                  : 'text-darkMuted hover:text-white'
              }`}
            >
              {isRtl ? 'استكشاف الوصفات' : 'Dish Explorer'}
            </button>
          </div>
        </div>

        {/* Search Bar + Quick Chips (Only for Calorie Lookup & Dish Explorer) */}
        {activeTab !== 'recommend' && (
        <div className="glass-panel p-5 sm:p-6 rounded-3xl space-y-4">
          <form onSubmit={handleSearch} className={`flex flex-col sm:flex-row gap-3 ${isRtl ? 'sm:flex-row-reverse' : ''}`}>
            <div className="relative flex-grow">
              <Search className={`w-4 h-4 text-lightMuted dark:text-darkMuted absolute top-1/2 -translate-y-1/2 ${
                isRtl ? 'right-4' : 'left-4'
              }`} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === 'calories'
                    ? (isRtl ? 'ابحث باسم طعام أو رقم باركود (مثال: Oats أو 3017620422003)...' : 'Search any food name or barcode (e.g. Oats or 3017620422003)...')
                    : (isRtl ? 'ابحث عن أي وجبة (مثال: Pasta, Salmon, Curry)...' : 'Search any dish (e.g. Pasta, Salmon, Curry)...')
                }
                className={`w-full bg-slate-100 dark:bg-[#18181B] rounded-xl py-3 text-xs text-lightText dark:text-white placeholder-lightMuted dark:placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-accent ${
                  isRtl ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4 text-left'
                }`}
              />
            </div>
            <div className={`flex gap-2.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-accent hover:bg-emerald-600 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {loading ? (isRtl ? 'جاري البحث...' : 'Searching...') : (isRtl ? 'بحث' : 'Search')}
              </button>
              {activeTab === 'meals' && (
                <button
                  type="button"
                  onClick={() => fetchMeals('', true)}
                  disabled={loading}
                  className="px-4 py-3 bg-slate-100 dark:bg-[#18181B] hover:bg-slate-200 dark:hover:bg-[#222226] text-lightText dark:text-white text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Shuffle className="w-3.5 h-3.5 text-accent" />
                  <span>{isRtl ? 'وجبة عشوائية' : 'Surprise Me'}</span>
                </button>
              )}
            </div>
          </form>

          {/* Quick Suggestions */}
          <div className={`flex flex-wrap gap-2 ${isRtl ? 'justify-end' : 'justify-start'}`}>
            {activeTab === 'calories'
              ? QUICK_FOODS.map((chip) => (
                  <button
                    key={chip.query}
                    type="button"
                    onClick={() => {
                      setQuery(chip.query);
                      fetchFoods(chip.query);
                    }}
                    className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#18181B] hover:text-accent text-[11px] font-semibold text-lightMuted dark:text-darkMuted transition-colors cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))
              : QUICK_MEALS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setQuery(chip);
                      fetchMeals(chip);
                    }}
                    className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#18181B] hover:text-accent text-[11px] font-semibold text-lightMuted dark:text-darkMuted transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
          </div>
        </div>
        )}

        {/* MEAL PICKS RECOMMENDER TAB */}
        {activeTab === 'recommend' && (
          <div className="space-y-6">
            <form onSubmit={fetchRecommendations} className="glass-panel p-5 sm:p-6 rounded-3xl space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Meal Time */}
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-darkMuted block mb-2.5">
                    {isRtl ? 'وقت الوجبة' : 'Meal Time'}
                  </label>
                  <div className={`flex flex-wrap gap-2 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                    {[
                      { id: 'breakfast', en: 'Breakfast', ar: 'فطار' },
                      { id: 'lunch', en: 'Lunch', ar: 'غداء' },
                      { id: 'dinner', en: 'Dinner', ar: 'عشاء' },
                      { id: 'snack', en: 'Late / Snack', ar: 'سناك' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMealTime(opt.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          mealTime === opt.id
                            ? 'bg-accent text-white'
                            : 'bg-[#18181B] text-darkMuted hover:text-white'
                        }`}
                      >
                        {isRtl ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Setting */}
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-darkMuted block mb-2.5">
                    {isRtl ? 'فين وهتاكل إزاي؟' : 'Setting'}
                  </label>
                  <div className={`flex flex-wrap gap-2 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                    {[
                      { id: 'home', en: 'Cook at Home', ar: 'في البيت (من التلاجة)' },
                      { id: 'eating_out', en: 'Eating Out', ar: 'أكل بره / أوردر' },
                      { id: 'quick', en: 'Quick 10-Min', ar: 'سريع في 10 دقايق' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSetting(opt.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          setting === opt.id
                            ? 'bg-accent text-white'
                            : 'bg-[#18181B] text-darkMuted hover:text-white'
                        }`}
                      >
                        {isRtl ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mood / Goal */}
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-darkMuted block mb-2.5">
                    {isRtl ? 'المزاج أو الهدف' : 'Mood & Goal'}
                  </label>
                  <div className={`flex flex-wrap gap-2 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                    {[
                      { id: 'light', en: 'Light', ar: 'خفيف' },
                      { id: 'high_protein', en: 'High Protein', ar: 'بروتين عالي' },
                      { id: 'comfort', en: 'Comfort', ar: 'أكل يدفّي' },
                      { id: 'balanced', en: 'Balanced', ar: 'متوازن' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMood(opt.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          mood === opt.id
                            ? 'bg-accent text-white'
                            : 'bg-[#18181B] text-darkMuted hover:text-white'
                        }`}
                      >
                        {isRtl ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Activity / Craving Input + Submit */}
              <div className={`flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/5 ${isRtl ? 'sm:flex-row-reverse' : ''}`}>
                <input
                  type="text"
                  value={contextNote}
                  onChange={(e) => setContextNote(e.target.value)}
                  placeholder={
                    isRtl
                      ? 'بتعمل إيه أو نفسك في إيه؟ (مثال: راجع من الجيم، بذاكر بالليل، خارج مع صحابي...)'
                      : 'What are you doing or craving? (e.g. post-workout, studying late, out with friends...)'
                  }
                  className={`flex-grow bg-[#18181B] rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-accent ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                />
                <button
                  type="submit"
                  disabled={recLoading}
                  className="px-6 py-3 bg-accent hover:bg-emerald-600 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  {recLoading
                    ? (isRtl ? 'جاري الترشيح...' : 'Finding Meals...')
                    : (isRtl ? 'رشّح لي وجبات' : 'Get Recommendations')}
                </button>
              </div>
            </form>

            {recError && (
              <p className="text-xs text-amber-400 px-1">{recError}</p>
            )}

            {recLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="glass-panel rounded-2xl h-80 animate-pulse" />
                ))}
              </div>
            ) : recommendations.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className={`glass-panel rounded-2xl overflow-hidden flex flex-col justify-between ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div>
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-zinc-900">
                        <img
                          src={rec.image}
                          alt={rec.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                        <span className={`absolute bottom-2.5 ${isRtl ? 'right-3' : 'left-3'} text-xs font-bold text-white drop-shadow flex items-center gap-1`}>
                          <Flame className="w-3.5 h-3.5 text-orange-400" />
                          {rec.calories}
                        </span>
                        <span className={`absolute bottom-2.5 ${isRtl ? 'left-3' : 'right-3'} text-[11px] font-semibold text-zinc-200 drop-shadow flex items-center gap-1`}>
                          <Clock className="w-3 h-3 text-accent" />
                          {rec.prepTime}
                        </span>
                      </div>

                      <div className="p-5 space-y-3">
                        <div>
                          <span className="text-[11px] font-semibold text-accent">
                            {rec.settingLabel}
                          </span>
                          <h3 className="text-base font-bold text-white mt-0.5">
                            {rec.title}
                          </h3>
                        </div>

                        <p className="text-xs text-zinc-300 leading-relaxed">
                          {rec.reason}
                        </p>

                        {/* Clean Macro Strip */}
                        <div className={`flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-darkMuted ${
                          isRtl ? 'flex-row-reverse' : ''
                        }`}>
                          <span>{isRtl ? 'بروتين' : 'Protein'}: <strong className="text-white">{rec.protein}</strong></span>
                          <span>{isRtl ? 'كارب' : 'Carbs'}: <strong className="text-white">{rec.carbs}</strong></span>
                          <span>{isRtl ? 'دهون' : 'Fat'}: <strong className="text-white">{rec.fat}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className={`px-5 pb-5 flex gap-2.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <button
                        type="button"
                        onClick={() => setSelectedMeal({
                          title: rec.title,
                          image: rec.image,
                          area: rec.settingLabel,
                          category: rec.calories,
                          ingredients: [...(rec.matchedIngredients || []), ...(rec.otherIngredients || [])],
                          steps: rec.steps || [],
                        })}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-[#18181B] hover:bg-[#222226] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        {isRtl ? 'التفاصيل' : 'View Recipe'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCookRecommendation(rec)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-accent hover:bg-emerald-600 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        {isRtl ? 'افتح في المساعد' : 'Cook in Workspace'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CALORIE LOOKUP TAB */}
        {activeTab === 'calories' && (
          <div className="space-y-6">
            {/* Live Meal Calorie Calculator Tray */}
            {mealTray.length > 0 && (
              <div className="glass-panel p-5 sm:p-6 rounded-3xl space-y-4">
                <div className={`flex flex-wrap items-center justify-between gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <h2 className="text-sm font-bold text-lightText dark:text-white">
                      {isRtl ? `حاسبة وجبتك (${mealTray.length} عناصر)` : `Your Meal Calculator (${mealTray.length} items)`}
                    </h2>
                    <p className="text-[11px] text-lightMuted dark:text-darkMuted">
                      {isRtl ? 'الإجمالي لكل 100 جرام من كل عنصر مضاف' : 'Combined totals (per 100g of each added item)'}
                    </p>
                  </div>
                  <button
                    onClick={() => setMealTray([])}
                    className="px-3.5 py-2 bg-red-600 text-white text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'مسح' : 'Clear'}</span>
                  </button>
                </div>

                {/* Totals Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#18181B]">
                    <p className="text-[11px] text-lightMuted dark:text-darkMuted">{isRtl ? 'السعرات' : 'Calories'}</p>
                    <p className="text-lg font-extrabold text-accent mt-0.5">{Math.round(totals.kcal)} kcal</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#18181B]">
                    <p className="text-[11px] text-lightMuted dark:text-darkMuted">{isRtl ? 'بروتين' : 'Protein'}</p>
                    <p className="text-lg font-extrabold text-lightText dark:text-white mt-0.5">{totals.protein.toFixed(1)}g</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#18181B]">
                    <p className="text-[11px] text-lightMuted dark:text-darkMuted">{isRtl ? 'كربوهيدرات' : 'Carbs'}</p>
                    <p className="text-lg font-extrabold text-lightText dark:text-white mt-0.5">{totals.carbs.toFixed(1)}g</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#18181B]">
                    <p className="text-[11px] text-lightMuted dark:text-darkMuted">{isRtl ? 'دهون' : 'Fat'}</p>
                    <p className="text-lg font-extrabold text-lightText dark:text-white mt-0.5">{totals.fat.toFixed(1)}g</p>
                  </div>
                </div>

                {/* Added Chips */}
                <div className="flex flex-wrap gap-2">
                  {mealTray.map((item) => (
                    <span
                      key={item.trayId}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#18181B] text-xs font-medium text-lightText dark:text-zinc-200"
                    >
                      <span>{item.name} ({item.kcal} kcal)</span>
                      <button
                        onClick={() => removeFromMealTray(item.trayId)}
                        className="text-lightMuted hover:text-red-500 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Food Results Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="glass-panel p-5 rounded-2xl h-56 animate-pulse" />
                ))}
              </div>
            ) : foods.length === 0 ? (
              <div className="glass-panel p-12 rounded-3xl text-center">
                <p className="text-sm font-bold text-lightText dark:text-white">
                  {isRtl ? 'لم يتم العثور على نتائج' : 'No foods found'}
                </p>
                <p className="text-xs text-lightMuted dark:text-darkMuted mt-1">
                  {isRtl ? 'جرب البحث باسم طعام آخر بالإنجليزية مثل Eggs أو Oats.' : 'Try searching for another food like Eggs, Salmon, or Oats.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {foods.map((food) => {
                  const totalMacros = Math.max(1, food.protein + food.carbs + food.fat);
                  const isAddedFridge = !!addedToFridgeIds[food.id];

                  return (
                    <div
                      key={food.id}
                      className={`glass-panel p-5 rounded-2xl flex flex-col justify-between space-y-4 ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      <div>
                        <div className={`flex items-start justify-between gap-2 mb-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-lightText dark:text-white line-clamp-2 leading-snug">
                              {food.name}
                            </h3>
                            <p className="text-[11px] text-lightMuted dark:text-darkMuted truncate mt-0.5">
                              {food.brand} · 100g
                            </p>
                          </div>
                          {food.nutriScore && (
                            <span className="shrink-0 text-[11px] font-extrabold text-accent">
                              {food.nutriScore}
                            </span>
                          )}
                        </div>

                        {/* Calories Highlight */}
                        <div className={`flex items-baseline gap-1.5 mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                          <Flame className="w-4 h-4 text-orange-400 self-center" />
                          <span className="text-2xl font-black text-lightText dark:text-white">{food.kcal}</span>
                          <span className="text-xs text-lightMuted dark:text-darkMuted">kcal</span>
                        </div>

                        {/* Macro Bars */}
                        <div className="space-y-2 text-[11px]">
                          <div>
                            <div className={`flex justify-between mb-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                              <span className="text-lightMuted dark:text-darkMuted">{isRtl ? 'بروتين' : 'Protein'}</span>
                              <span className="font-bold text-lightText dark:text-white">{food.protein}g</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#18181B] overflow-hidden">
                              <div
                                className="h-full bg-accent rounded-full"
                                style={{ width: `${Math.min(100, (food.protein / totalMacros) * 100)}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className={`flex justify-between mb-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                              <span className="text-lightMuted dark:text-darkMuted">{isRtl ? 'كربوهيدرات' : 'Carbs'}</span>
                              <span className="font-bold text-lightText dark:text-white">{food.carbs}g</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#18181B] overflow-hidden">
                              <div
                                className="h-full bg-sky-500 rounded-full"
                                style={{ width: `${Math.min(100, (food.carbs / totalMacros) * 100)}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className={`flex justify-between mb-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                              <span className="text-lightMuted dark:text-darkMuted">{isRtl ? 'دهون' : 'Fat'}</span>
                              <span className="font-bold text-lightText dark:text-white">{food.fat}g</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#18181B] overflow-hidden">
                              <div
                                className="h-full bg-amber-400 rounded-full"
                                style={{ width: `${Math.min(100, (food.fat / totalMacros) * 100)}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className={`flex gap-2 pt-3 border-t border-slate-100 dark:border-white/5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <button
                          onClick={() => addToMealTray(food)}
                          className="flex-1 py-2 px-3 rounded-xl bg-accent hover:bg-emerald-600 text-white text-[11px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{isRtl ? 'للوجبة' : 'Add to Meal'}</span>
                        </button>
                        <button
                          onClick={() => handleAddToFridge(food)}
                          disabled={isAddedFridge}
                          className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-[#18181B] hover:bg-slate-200 dark:hover:bg-[#222226] text-lightText dark:text-white text-[11px] font-bold transition-colors cursor-pointer disabled:text-accent flex items-center justify-center gap-1"
                          title={isRtl ? 'أضف للثلاجة' : 'Add to Fridge Inventory'}
                        >
                          {isAddedFridge ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          <span>{isRtl ? 'للثلاجة' : 'Fridge'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* DISH EXPLORER TAB */}
        {activeTab === 'meals' && (
          <div className="space-y-6">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="glass-panel rounded-2xl h-64 animate-pulse" />
                ))}
              </div>
            ) : meals.length === 0 ? (
              <div className="glass-panel p-12 rounded-3xl text-center">
                <p className="text-sm font-bold text-lightText dark:text-white">
                  {isRtl ? 'لم يتم العثور على وصفات' : 'No dishes found'}
                </p>
                <p className="text-xs text-lightMuted dark:text-darkMuted mt-1">
                  {isRtl ? 'جرب البحث بكلمة أخرى أو اضغط على "وجبة عشوائية".' : 'Try another keyword or click "Surprise Me".'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {meals.map((meal) => (
                  <div
                    key={meal.id}
                    onClick={() => setSelectedMeal(meal)}
                    className="glass-panel rounded-2xl overflow-hidden cursor-pointer group flex flex-col"
                  >
                    <div className="relative w-full h-40 shrink-0 overflow-hidden bg-zinc-900">
                      <img
                        src={meal.image}
                        alt={meal.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className={`absolute bottom-2.5 ${isRtl ? 'right-3' : 'left-3'} text-[11px] font-bold text-white drop-shadow`}>
                        {meal.area} · {meal.category}
                      </span>
                    </div>
                    <div className={`p-4 flex flex-col justify-between flex-grow ${isRtl ? 'text-right' : 'text-left'}`}>
                      <h3 className="text-sm font-bold text-lightText dark:text-white line-clamp-1 mb-1">
                        {meal.title}
                      </h3>
                      <p className="text-[11px] text-lightMuted dark:text-darkMuted line-clamp-2">
                        {meal.ingredients.slice(0, 4).join(', ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* Selected Meal Detail Modal (Shared by Meal Picks & Dish Explorer) */}
        {selectedMeal && (
              <div
                onClick={() => setSelectedMeal(null)}
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#121214] shadow-2xl"
                >
                  <div className="relative h-52 sm:h-60 w-full overflow-hidden">
                    <img
                      src={selectedMeal.image}
                      alt={selectedMeal.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <button
                      onClick={() => setSelectedMeal(null)}
                      className="absolute top-4 right-4 p-1.5 text-white/90 hover:text-white cursor-pointer transition-colors focus:outline-none"
                    >
                      <X className="w-5 h-5 drop-shadow" />
                    </button>
                    <div className="absolute bottom-4 left-6 right-6">
                      <p className="text-xs font-semibold text-accent mb-1">
                        {selectedMeal.area} · {selectedMeal.category}
                      </p>
                      <h3 className="text-xl font-black text-white">{selectedMeal.title}</h3>
                    </div>
                  </div>

                  <div className={`p-6 space-y-5 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-lightMuted dark:text-darkMuted mb-2.5">
                        {isRtl ? 'المكونات' : 'Ingredients'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedMeal.ingredients.map((ing, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-slate-100 dark:bg-[#18181B] text-xs text-lightText dark:text-zinc-200"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-lightMuted dark:text-darkMuted mb-2.5">
                        {isRtl ? 'خطوات التحضير' : 'Instructions'}
                      </h4>
                      <ol className="space-y-2 text-xs text-lightText dark:text-zinc-300 leading-relaxed list-decimal list-inside">
                        {selectedMeal.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {selectedMeal.youtube && (
                      <a
                        href={selectedMeal.youtube}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{isRtl ? 'مشاهدة الفيديو على يوتيوب' : 'Watch Video Tutorial'}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
        )}

      </div>
    </Layout>
  );
}
