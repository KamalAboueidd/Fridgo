import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, ChefHat, Leaf, ArrowRight, Check, HelpCircle, Star, Plus, Minus } from 'lucide-react';
import Layout from '../../components/Layout';
import { useLanguage } from '../../hooks/LanguageContext';

export default function LandingPage() {
  const { t, isRtl, language } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [faqOpen, setFaqOpen] = useState({});

  useEffect(() => {
    document.title = language === 'en'
      ? 'Fridgo | Smart Refrigerator & Culinary Companion'
      : 'Fridgo | رفيق المطبخ الذكي ولوحة المأكولات';
  }, [language]);

  const toggleFaq = (idx) => {
    setFaqOpen(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const scanItems = [
    { name: 'Organic Eggs', confidence: '98%', category: 'Proteins' },
    { name: 'Baby Spinach', confidence: '95%', category: 'Greens' },
    { name: 'Whole Milk', confidence: '92%', category: 'Dairy' },
    { name: 'Cherry Tomatoes', confidence: '89%', category: 'Produce' }
  ];

  const stepsData = [
    {
      title: t('step01'),
      description: t('step01Desc'),
      icon: <Scan className="w-5 h-5 text-accent" />
    },
    {
      title: t('step02'),
      description: t('step02Desc'),
      icon: <Leaf className="w-5 h-5 text-emerald-500" />
    },
    {
      title: t('step03'),
      description: t('step03Desc'),
      icon: <ChefHat className="w-5 h-5 text-accent-coral" />
    }
  ];

  const testimonials = [
    {
      name: "الشيف ياسين المنصوري",
      role: "رئيس طهاة تنفيذي",
      quote: "فريدجو غيرت طريقة عملنا في المطبخ تماماً. الفحص البصري سريع للغاية وموديل الوصفات دقيق ويقترح وجبات رائعة بمكونات بسيطة.",
      gradient: "from-emerald-400 via-teal-500 to-cyan-600"
    },
    {
      name: "د. أميرة يوسف",
      role: "أخصائية تغذية علاجية",
      quote: "الهدر الغذائي انخفض لدينا إلى الصفر تقريباً. المنصة تنبهنا للمواد القريبة من التلف ونطبخ بها فوراً بناءً على الجداول المقترحة.",
      gradient: "from-fuchsia-500 via-purple-500 to-orange-400"
    },
    {
      name: "الأستاذ عمر فاروق",
      role: "محب للطهي المنزلي",
      quote: "أعشق المساعد الذكي كثيراً، استبدل المكونات بسهولة ببدائل صحية وأحضر أطباقاً فاخرة بما يتوفر في ثلاجتي بكل سلاسة.",
      gradient: "from-sky-400 via-blue-500 to-indigo-600"
    },
    {
      name: "نادية سليمان",
      role: "مدونة طعام وصانعة محتوى",
      quote: "تصميم المنصة رائع ومريح للعين والوضع الفاتح مذهل جداً، والتنقل الفوري بين اللغات جعل التجربة غاية في السلاسة.",
      gradient: "from-amber-400 via-orange-500 to-rose-500"
    },
    {
      name: "خالد مراد",
      role: "طاهٍ هاوٍ",
      quote: "أفضل تطبيق مطبخ استخدمته على الإطلاق. محرك الاكتشاف ذكي والمقترحات عملية وسريعة وتوفر الكثير من المشاوير للبقالة.",
      gradient: "from-teal-300 via-emerald-500 to-blue-600"
    }
  ];

  const faqs = [
    {
      question: t('faqQ1'),
      answer: t('faqA1')
    },
    {
      question: t('faqQ2'),
      answer: t('faqA2')
    },
    {
      question: t('faqQ3'),
      answer: t('faqA3')
    },
    {
      question: t('faqQ4'),
      answer: t('faqA4')
    }
  ];

  return (
    <Layout>
      {/* HERO SECTION - w-full, min-h-screen, theme-independent dark background */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-start px-6 md:px-16 py-32 overflow-hidden bg-black">
        {/* Background image covering full section */}
        <div className="absolute inset-0 z-0">
          <img
            src="/fridge_hero_editorial.jpg"
            alt="Fridgo Modern Kitchen"
            className="w-full h-full object-cover object-center opacity-90"
          />
          {/* Dark linear gradient mask */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/50 to-transparent" />
        </div>

        {/* Content overlayed inside a centered layout helper — always stays on the dark left side */}
        <div dir="ltr" className="relative z-10 w-full max-w-7xl mx-auto">
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`max-w-xl flex flex-col ${isRtl ? 'text-right items-start' : 'text-left items-start'}`}
          >
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-sans font-black tracking-tight leading-[1.15] mb-5 text-white"
            >
              {t('heroTitlePart1')} <br />
              <span className="text-accent">
                {t('heroTitlePart2')}
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm md:text-base text-zinc-300 mb-8 leading-relaxed max-w-lg"
            >
              {t('heroSubtitle')}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                to="/detect"
                className="px-6 py-3 text-xs font-bold text-white bg-accent rounded-xl hover:bg-emerald-600 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{t('getStarted')}</span>
                <ArrowRight className={`w-4 h-4 shrink-0 ${isRtl ? 'rotate-180' : ''}`} />
              </Link>
              <Link
                to="/nutrition"
                className="px-6 py-3 text-xs font-bold text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{isRtl ? 'حاسبة السعرات' : 'Explore Calories'}</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Centered Content Below the Fold (Theme-controlled light/dark backgrounds) */}
      <div className="w-full max-w-7xl mx-auto px-6 py-16 flex flex-col space-y-24 md:space-y-36">
        
        {/* Value Propositions — Clean Editorial Strip (No Card Boxes) */}
        <section id="features" className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10 scroll-mt-28">
          <div className={`py-7 md:py-8 md:px-8 first:md:pl-0 last:md:pr-0 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`mb-3 flex ${isRtl ? 'justify-end' : 'justify-start'}`}>
              <Scan className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-bold text-base text-white mb-2">{t('instantScanTitle')}</h3>
            <p className="text-xs text-darkMuted leading-relaxed">{t('instantScanDesc')}</p>
          </div>

          <div className={`py-7 md:py-8 md:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`mb-3 flex ${isRtl ? 'justify-end' : 'justify-start'}`}>
              <ChefHat className="w-5 h-5 text-emerald-500" />
            </div>
            <h3 className="font-bold text-base text-white mb-2">{t('smartRecipesTitle')}</h3>
            <p className="text-xs text-darkMuted leading-relaxed">{t('smartRecipesDesc')}</p>
          </div>

          <div className={`py-7 md:py-8 md:px-8 first:md:pl-0 last:md:pr-0 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`mb-3 flex ${isRtl ? 'justify-end' : 'justify-start'}`}>
              <Leaf className="w-5 h-5 text-accent-coral" />
            </div>
            <h3 className="font-bold text-base text-white mb-2">{t('zeroWasteTitle')}</h3>
            <p className="text-xs text-darkMuted leading-relaxed">{t('zeroWasteDesc')}</p>
          </div>
        </section>

        {/* LIVE DEMO BENTO GRID SECTION */}
        <section id="demo" className="scroll-mt-28">
          <div className="text-center max-w-xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-lightText dark:text-white mb-3">
              {t('realtimeVisionTitle')}
            </h2>
            <p className="text-lightMuted dark:text-darkMuted text-xs md:text-sm">
              {t('realtimeVisionDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
            {/* Fridge Visual Preview (Left 7-columns) */}
            <div className="lg:col-span-7 rounded-3xl glass-panel overflow-hidden relative min-h-[340px] md:min-h-[440px] flex flex-col justify-end">
              <img
                src="https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop"
                alt="Fridge interior"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

              {/* Clean bottom action bar */}
              <div className={`relative z-10 p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${isRtl ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
                <div>
                  <p className="text-sm font-bold text-white">
                    {t('simulatingCamera')}
                  </p>
                  <p className="text-xs text-zinc-300 mt-0.5">
                    {t('gpuAcc')} · {t('latency')}
                  </p>
                </div>
                <Link
                  to="/detect"
                  className="px-5 py-2.5 bg-accent text-white hover:bg-emerald-600 text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
                >
                  {t('launchApp')}
                </Link>
              </div>
            </div>

            {/* Detected Entities Display (Right 5-columns — Transparent on Page Bg with Hairline Dividers) */}
            <div className={`lg:col-span-5 flex flex-col justify-between py-2 lg:px-2 relative ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className="mb-6">
                <div className={`flex justify-between items-center gap-3 mb-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <h3 className="font-bold text-base text-white">{t('detectionTags')}</h3>
                  <span className="text-xs font-medium text-accent">{t('confidenceThreshold')}</span>
                </div>
                <p className="text-darkMuted text-xs leading-relaxed">
                  {t('decodedListDesc')}
                </p>
              </div>

              {/* Scan List entries — Transparent with subtle horizontal divider lines */}
              <div className="divide-y divide-white/10 border-t border-b border-white/10 mb-6">
                {scanItems.map((item, idx) => (
                  <div
                    key={item.name}
                    className={`flex items-center justify-between py-3.5 ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <span className="text-lg leading-none select-none">
                        {idx === 0 && '🥚'}
                        {idx === 1 && '🥬'}
                        {idx === 2 && '🥛'}
                        {idx === 3 && '🍅'}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">{item.name}</p>
                        <p className="text-[11px] text-darkMuted">{item.category}</p>
                      </div>
                    </div>

                    <div className={`flex items-center gap-2.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <span className="text-xs font-bold text-white">{item.confidence}</span>
                      <Check className="w-4 h-4 text-accent" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer note */}
              <div className={`flex items-center justify-between text-xs text-darkMuted ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span>{t('gpuAcc')}</span>
                <span className="text-accent font-semibold">{t('latency')}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT THE SYSTEM — Editorial Split Layout (No Card Boxes) */}
        <section id="about" className="scroll-mt-28 space-y-20">
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${isRtl ? 'text-right' : 'text-left'}`}>
            {/* Left Narrative Column */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                {isRtl ? 'عن فريدجو' : 'About Fridgo'}
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {isRtl
                  ? 'مبني لمطبخك الحقيقي، مش مجرد تطبيق وصفات تاني.'
                  : 'Built for real kitchens, not just another recipe list.'}
              </h2>
              <p className="text-sm text-darkMuted leading-relaxed">
                {isRtl
                  ? 'معظمنا بيشتري خضار ومكونات وينساها في التلاجة لحد ما تبوظ، أو بيقف محتار يطبخ إيه بالموجود، أو بيتعب في حساب السعرات. فريدجو بيربط اللي جوه تلاجتك بوصفات عملية وحاسبة سعرات فورية في خطوات بسيطة.'
                  : 'Most households throw away forgotten groceries every week, waste time wondering what to cook with leftover ingredients, and struggle to estimate calories. Fridgo connects what is already in your fridge to practical recipes and instant nutrition data.'}
              </p>

              <div className={`flex flex-wrap items-center gap-6 pt-2 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                <Link
                  to="/detect"
                  className={`inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-emerald-400 transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span>{isRtl ? 'افتح مساحة العمل' : 'Open Workspace'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                </Link>
                <Link
                  to="/nutrition"
                  className={`inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-darkMuted transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span>{isRtl ? 'جرّب حاسبة السعرات' : 'Explore Calories'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            </div>

            {/* Right Editorial Capabilities List (Hairline Dividers, Zero Cards) */}
            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              <div className={`py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${isRtl ? 'text-right' : 'text-left'}`}>
                <h3 className="sm:col-span-4 text-sm font-bold text-white">
                  {isRtl ? 'فحص التلاجة بالصور' : 'Fridge Photo Scan'}
                </h3>
                <p className="sm:col-span-8 text-xs text-darkMuted leading-relaxed">
                  {isRtl
                    ? 'ارفع صورة لثلاجتك ليتم استخراج المكونات وتصنيفها مع الكميات التقريبية، مع إمكانية الإضافة والتعديل اليدوي في أي وقت.'
                    : 'Upload a photo of your fridge to detect ingredients, categories, and quantities automatically, or edit your inventory manually anytime.'}
                </p>
              </div>

              <div className={`py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${isRtl ? 'text-right' : 'text-left'}`}>
                <h3 className="sm:col-span-4 text-sm font-bold text-white">
                  {isRtl ? 'وصفات بالموجود عندك' : 'Matched Recipes'}
                </h3>
                <p className="sm:col-span-8 text-xs text-darkMuted leading-relaxed">
                  {isRtl
                    ? 'اقتراحات وصفات مصممة على المكونات المتوفرة فعلاً عندك مع نسبة التطابق ووقت التحضير والسعرات لكل طبق.'
                    : 'Practical dish suggestions ranked around what you already have, showing match percentage, prep time, and calories per dish.'}
                </p>
              </div>

              <div className={`py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${isRtl ? 'text-right' : 'text-left'}`}>
                <h3 className="sm:col-span-4 text-sm font-bold text-white">
                  {isRtl ? 'تعديلات الطبخ الفورية' : 'Cooking Guidance'}
                </h3>
                <p className="sm:col-span-8 text-xs text-darkMuted leading-relaxed">
                  {isRtl
                    ? 'مساعد محادثة يفهم الوصفة المختارة ومكوناتك، يقترح بدائل لأي مكون ناقص ويعدّل الكميات ويمشي معاك خطوة بخطوة.'
                    : 'A recipe-aware chat assistant that suggests ingredient swaps, scales servings, and guides you through each step.'}
                </p>
              </div>

              <div className={`py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${isRtl ? 'text-right' : 'text-left'}`}>
                <h3 className="sm:col-span-4 text-sm font-bold text-white">
                  {isRtl ? 'ترشيحات وجبات حسب وضعك' : 'Context Meal Picks'}
                </h3>
                <p className="sm:col-span-8 text-xs text-darkMuted leading-relaxed">
                  {isRtl
                    ? 'اختر وقت الوجبة (فطار، غداء، عشاء)، وهل هتطبخ في البيت أم هتاكل بره، ومزاجك أو نشاطك الحالي — لتحصل على ترشيحات مخصصة بالسعرات والماكروز.'
                    : 'Choose your meal time, whether you are cooking at home or eating out, and your mood or activity to get tailored dishes with calories and macros.'}
                </p>
              </div>

              <div className={`py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${isRtl ? 'text-right' : 'text-left'}`}>
                <h3 className="sm:col-span-4 text-sm font-bold text-white">
                  {isRtl ? 'السعرات، الباركود، والوجبات' : 'Calories, Barcodes & Dishes'}
                </h3>
                <p className="sm:col-span-8 text-xs text-darkMuted leading-relaxed">
                  {isRtl
                    ? 'ابحث باسم أي طعام أو رقم باركود لمعرفة السعرات والبروتين والكربوهيدرات والدهون، اجمع سعرات وجبتك بالكامل، أو استكشف وصفات عالمية.'
                    : 'Search any food name or 8–14 digit barcode for calories and macros, sum a full meal total in seconds, or explore global dishes with video guides.'}
                </p>
              </div>
            </div>
          </div>

          {/* Minimal Nutrition & Meal Picks Showcase */}
          <div className="border-t border-white/10 pt-16">
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {isRtl ? 'السعرات والترشيحات' : 'Nutrition & Meal Picks'}
                </p>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
                  {isRtl
                    ? 'كل وجبة ليها حسابها، سواء في البيت أو بره.'
                    : 'Every meal accounted for, at home or eating out.'}
                </h3>
                <p className="text-xs md:text-sm text-darkMuted leading-relaxed">
                  {isRtl
                    ? 'سواء بتجهز فطار سريع، راجع من الجيم، أو بتطلب أكل بره، صفحة السعرات بترشح لك وجبات مناسبة لوقتك وتخليك تفحص سعرات أي منتج أو باركود قبل ما تاكله.'
                    : 'Whether you are making a quick breakfast, recovering post-workout, or eating out, the Nutrition Explorer recommends dishes for your exact moment and lets you verify calories or product barcodes before you eat.'}
                </p>
                <div className={`pt-2 flex flex-wrap gap-5 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                  <Link
                    to="/nutrition"
                    className={`inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-emerald-400 transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <span>{isRtl ? 'افتح حاسبة السعرات والترشيحات' : 'Open Nutrition Explorer'}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                  </Link>
                </div>
              </div>

              {/* Clean Typographic Nutrition Strip (No noisy cards) */}
              <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
                <div className={`py-4 flex items-center justify-between gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <p className="text-xs font-bold text-white">{isRtl ? 'ترشيحات حسب الوقت والمزاج' : 'Context Meal Picks'}</p>
                    <p className="text-[11px] text-darkMuted mt-0.5">{isRtl ? 'فطار · غداء · عشاء · سناك — في البيت أو بره' : 'Breakfast, lunch, dinner, or snack — at home or eating out'}</p>
                  </div>
                  <span className="text-xs font-semibold text-accent shrink-0">/nutrition</span>
                </div>
                <div className={`py-4 flex items-center justify-between gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <p className="text-xs font-bold text-white">{isRtl ? 'البحث بالاسم أو الباركود' : 'Food & Barcode Lookup'}</p>
                    <p className="text-[11px] text-darkMuted mt-0.5">{isRtl ? 'السعرات، البروتين، الكربوهيدرات، الدهون، وتقييم Nutri-Score' : 'Calories per 100g, protein, carbs, fat, and Nutri-Score'}</p>
                  </div>
                  <span className="text-xs font-semibold text-white shrink-0">OpenFoodFacts</span>
                </div>
                <div className={`py-4 flex items-center justify-between gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <p className="text-xs font-bold text-white">{isRtl ? 'حاسبة سعرات الوجبة' : 'Live Meal Calculator'}</p>
                    <p className="text-[11px] text-darkMuted mt-0.5">{isRtl ? 'اجمع سعرات أكتر من عنصر أو أضفه مباشرة لثلاجتك' : 'Sum multiple items or send any food straight to your fridge'}</p>
                  </div>
                  <span className="text-xs font-semibold text-white shrink-0">Real-Time</span>
                </div>
                <div className={`py-4 flex items-center justify-between gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <p className="text-xs font-bold text-white">{isRtl ? 'مستكشف الوجبات العالمية' : 'Global Dish Explorer'}</p>
                    <p className="text-[11px] text-darkMuted mt-0.5">{isRtl ? 'مكونات، خطوات تحضير، وفيديوهات شرح لأطباق عالمية' : 'Ingredients, preparation steps, and video tutorials'}</p>
                  </div>
                  <span className="text-xs font-semibold text-white shrink-0">TheMealDB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 3-Step Walkthrough */}
          <div>
            <div className="text-center max-w-xl mx-auto mb-10 md:mb-12">
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-2">
                {t('workflowTitle')}
              </h3>
              <p className="text-darkMuted text-xs md:text-sm">
                {t('workflowDesc')}
              </p>
            </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Steps Timeline (Left 5-columns) */}
            <div className="lg:col-span-5 flex flex-col space-y-3">
              {stepsData.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.title}
                    onClick={() => setActiveStep(idx)}
                    className={`p-5 rounded-2xl transition-all duration-300 focus:outline-none cursor-pointer ${
                      isRtl ? 'text-right' : 'text-left'
                    } ${
                      isActive
                        ? 'bg-white dark:bg-[#18181B] shadow-sm'
                        : 'hover:bg-slate-100/70 dark:hover:bg-[#121214] bg-transparent'
                    }`}
                  >
                    <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <div className="shrink-0">
                        {step.icon}
                      </div>
                      <div>
                        <h4 className={`text-sm font-bold ${isActive ? 'text-accent' : 'text-lightText dark:text-white'}`}>
                          {step.title}
                        </h4>
                        <p className="text-xs text-lightMuted dark:text-darkMuted mt-1 hidden md:block">
                          {t('clickPreview')}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Showcase Preview Panel (Right 7-columns) */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-6 md:p-8 min-h-[340px] flex flex-col justify-between relative overflow-hidden">
              <div className={`flex justify-between items-center mb-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span className="text-xs font-bold text-accent">
                  {t('phaseVisualizer', { step: activeStep + 1 })}
                </span>
                <span className="text-xs text-lightMuted dark:text-darkMuted">
                  {activeStep + 1} / 3
                </span>
              </div>

              {/* Dynamic slide preview */}
              <div className="flex-grow flex items-center justify-center py-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="w-full"
                  >
                    {activeStep === 0 && (
                      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#18181B] flex flex-col items-center text-center space-y-4">
                        <Scan className="w-10 h-10 text-accent" />
                        <h4 className="font-bold text-base text-lightText dark:text-white">
                          {isRtl ? 'التعرف السريع على المكونات' : 'Quick Ingredient Recognition'}
                        </h4>
                        <p className="text-xs text-lightMuted dark:text-darkMuted max-w-md leading-relaxed">
                          {isRtl
                            ? 'ارفع صورة لثلاجتك ليتم استخراج المكونات المتاحة تلقائياً وتجهيزها لاقتراح الوصفات المناسبة.'
                            : 'Upload a photo of your fridge to automatically identify available items and prepare them for recipe matching.'}
                        </p>
                      </div>
                    )}

                    {activeStep === 1 && (
                      <div className={`p-6 rounded-2xl bg-slate-50 dark:bg-[#18181B] flex flex-col space-y-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                        <div className={`flex justify-between items-center pb-3 border-b border-slate-200/70 dark:border-white/5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                          <span className="text-sm font-bold text-lightText dark:text-white">
                            {isRtl ? 'ملخص المخزون' : 'Inventory Summary'}
                          </span>
                          <span className="text-xs font-semibold text-emerald-500">
                            {isRtl ? '4 عناصر جاهزة' : '4 items ready'}
                          </span>
                        </div>
                        <div className="space-y-3 text-xs">
                          <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                            <span className="text-lightMuted dark:text-darkMuted">{isRtl ? 'حالة الطزاجة:' : 'Freshness status:'}</span>
                            <span className="text-emerald-500 font-semibold">{isRtl ? 'ممتازة (92%)' : 'Optimal (92%)'}</span>
                          </div>
                          <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                            <span className="text-lightMuted dark:text-darkMuted">{isRtl ? 'الأقرب للاستخدام:' : 'Use soon:'}</span>
                            <span className="text-lightText dark:text-white font-medium">{isRtl ? 'سبانخ طازجة — 4 أيام' : 'Baby Spinach — 4 days left'}</span>
                          </div>
                          <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                            <span className="text-lightMuted dark:text-darkMuted">{isRtl ? 'التوفير المتوقع:' : 'Estimated savings:'}</span>
                            <span className="text-accent font-bold">{isRtl ? 'تجنب هدر الطعام أسبوعياً' : 'Less weekly food waste'}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeStep === 2 && (
                      <div className={`p-6 rounded-2xl bg-slate-50 dark:bg-[#18181B] flex flex-col space-y-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                        <div className={`flex items-start gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                          <ChefHat className="w-5 h-5 text-accent shrink-0 mt-1" />
                          <div className="p-3.5 rounded-2xl bg-white dark:bg-[#121214] text-xs text-lightText dark:text-white leading-relaxed">
                            {isRtl
                              ? 'اقترحت لك وصفة "بيض مخفوق بالسبانخ". أخبرني إذا كنت تريد استبدال أي مكون أو زيادة عدد الحصص.'
                              : 'I matched "Spinach Scrambled Eggs" from your fridge items. Let me know if you want to swap an ingredient or adjust the servings.'}
                          </div>
                        </div>
                        <div className={`flex ${isRtl ? 'justify-start' : 'justify-end'}`}>
                          <div className="p-3.5 rounded-2xl bg-accent/15 text-xs text-accent font-medium leading-relaxed">
                            {isRtl
                              ? 'استبدل زيت الكمأة بالزبدة وزِد الكمية لتكفي 4 أشخاص.'
                              : 'Swap truffle oil for butter and scale the recipe for 4 servings.'}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="text-xs text-lightMuted dark:text-darkMuted text-center mt-5 leading-relaxed">
                {stepsData[activeStep].description}
              </p>
            </div>
          </div>
          </div>
        </section>

        {/* CHEF ENDORSEMENTS - Automatic Horizontal Infinite Marquee Carousel */}
        <section className="py-8 bg-slate-50/50 dark:bg-[#0C0C0E] overflow-hidden -mx-6">
          <div className="max-w-7xl mx-auto w-full px-6 mb-10 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-lightText dark:text-white mb-3">
              {t('chefEndorsements')}
            </h2>
            <p className="text-lightMuted dark:text-darkMuted text-xs md:text-sm">
              {t('chefEndorsementsDesc')}
            </p>
          </div>

          <div dir="ltr" className="relative w-full flex items-center overflow-hidden">
            {/* Left & Right gradient masks for premium slider visual */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-darkBg to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-darkBg to-transparent z-10 pointer-events-none" />

            {/* Marquee Row Container */}
            <div className="flex gap-6 animate-marquee py-4">
              {/* Duplicate the array to allow continuous scroll looping */}
              {[...testimonials, ...testimonials].map((t, idx) => (
                <div 
                  key={idx} 
                  className={`w-[290px] md:w-[350px] p-6 rounded-2xl bg-white dark:bg-[#121214] shadow-sm flex flex-col justify-between shrink-0 ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  <div>
                    {/* Stars */}
                    <div className="flex space-x-1 mb-4 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-lightText dark:text-white leading-relaxed italic mb-6">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className={`flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-white/5 ${
                    isRtl ? 'flex-row-reverse' : ''
                  }`}>
                    <div
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.gradient} shrink-0`}
                    />
                    <div>
                      <h4 className="text-xs font-bold text-lightText dark:text-white">{t.name}</h4>
                      <p className="text-[11px] text-lightMuted dark:text-darkMuted font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION SECTION (Clean line-based design) */}
        <section id="faq" className="max-w-4xl mx-auto w-full scroll-mt-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-lightText dark:text-white mb-3">
              {t('faqTitle')}
            </h2>
            <p className="text-lightMuted dark:text-darkMuted text-xs">
              {t('faqDesc')}
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {faqs.map((faq, idx) => {
              const isOpen = faqOpen[idx];
              return (
                <div key={idx} className="py-4">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-3 flex justify-between items-center text-left focus:outline-none hover:opacity-80 cursor-pointer"
                  >
                    <span className={`text-xs md:text-sm font-semibold text-lightText dark:text-white flex items-center gap-2.5 ${isRtl ? 'space-x-reverse text-right' : ''}`}>
                      <HelpCircle className="w-4 h-4 text-accent shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? <Minus className="w-4 h-4 text-accent shrink-0" /> : <Plus className="w-4 h-4 text-accent shrink-0" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className={`py-3 px-6 text-xs text-lightMuted dark:text-darkMuted leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </Layout>
  );
}
