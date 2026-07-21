import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, ChefHat, Leaf, Play, ArrowRight, Check, HelpCircle, Star, Plus, Minus } from 'lucide-react';
import Layout from '../../components/Layout';
import { useLanguage } from '../../hooks/LanguageContext';

export default function LandingPage() {
  const { t, isRtl, language } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [scanStep, setScanStep] = useState(0);
  const [faqOpen, setFaqOpen] = useState({});

  useEffect(() => {
    document.title = language === 'en'
      ? 'Fridgo | AI-Powered Smart Refrigerator & Culinary Companion'
      : 'Fridgo | رفيق المطبخ الذكي ولوحة المأكولات';
  }, [language]);

  // Cycle the interactive scan items display
  useEffect(() => {
    const timer = setInterval(() => {
      setScanStep((prev) => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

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
      avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "د. أميرة يوسف",
      role: "أخصائية تغذية علاجية",
      quote: "الهدر الغذائي انخفض لدينا إلى الصفر تقريباً. المنصة تنبهنا للمواد القريبة من التلف ونطبخ بها فوراً بناءً على الجداول المقترحة.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "الأستاذ عمر فاروق",
      role: "محب للطهي المنزلي",
      quote: "أعشق المساعد الذكي كثيراً، استبدل المكونات بسهولة ببدائل صحية وأحضر أطباقاً فاخرة بما يتوفر في ثلاجتي بكل سلاسة.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "نادية سليمان",
      role: "مدونة طعام وصانعة محتوى",
      quote: "تصميم المنصة رائع ومريح للعين والوضع الفاتح مذهل جداً، والتنقل الفوري بين اللغات جعل التجربة غاية في السلاسة.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "خالد مراد",
      role: "طاهٍ هاوٍ",
      quote: "أفضل تطبيق مطبخ استخدمته على الإطلاق. محرك الاكتشاف ذكي والمقترحات عملية وسريعة وتوفر الكثير من المشاوير للبقالة.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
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
            src="/fridge_smart_scan_hero.png"
            alt="Culinary Scan Visual"
            className="w-full h-full object-cover object-center opacity-85"
          />
          {/* Dark linear gradient mask */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/50 to-transparent" />
        </div>

        {/* Content overlayed inside a centered layout helper */}
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className={`max-w-2xl flex flex-col ${
            isRtl ? 'text-right items-end' : 'text-left items-start'
          }`}>
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-sans font-black tracking-tight leading-[1.1] mb-6 text-white"
            >
              {t('heroTitlePart1')} <br />
              <span className="bg-gradient-to-r from-accent via-emerald-600 to-accent-coral bg-clip-text text-transparent dark:from-accent dark:via-cyan-300 dark:to-white">
                {t('heroTitlePart2')}
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm md:text-base text-slate-300 mb-8 leading-relaxed max-w-lg"
            >
              {t('heroSubtitle')}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`flex flex-row items-center gap-3 w-full max-w-md ${isRtl ? 'flex-row-reverse' : ''}`}
            >
              <Link
                to="/detect"
                className="flex-1 sm:flex-initial px-4 py-2.5 sm:px-8 sm:py-3.5 text-[10px] sm:text-xs font-bold tracking-widest text-white bg-accent rounded-full hover:bg-emerald-600 hover:shadow-accent-glow transition-all duration-300 flex items-center justify-center space-x-2 space-x-reverse cursor-pointer whitespace-nowrap"
              >
                <span>{t('getStarted')}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <a
                href="#demo"
                className="flex-1 sm:flex-initial px-4 py-2.5 sm:px-8 sm:py-3.5 text-[10px] sm:text-xs font-bold tracking-widest text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 space-x-reverse cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>{t('viewDemo')}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Centered Content Below the Fold (Theme-controlled light/dark backgrounds) */}
      <div className="w-full max-w-7xl mx-auto px-6 py-16 flex flex-col space-y-24 md:space-y-36">
        
        {/* Bento Props */}
        <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 scroll-mt-28">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#131A26]/40 shadow-sm border border-slate-100 dark:border-white/5">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Scan className="w-4 h-4 text-accent" />
            </div>
            <h3 className="font-semibold text-base text-lightText dark:text-white mb-1.5">{t('instantScanTitle')}</h3>
            <p className="text-xs text-lightMuted dark:text-darkMuted leading-relaxed">{t('instantScanDesc')}</p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#131A26]/40 shadow-sm border border-slate-100 dark:border-white/5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4">
              <ChefHat className="w-4 h-4 text-emerald-500" />
            </div>
            <h3 className="font-semibold text-base text-lightText dark:text-white mb-1.5">{t('smartRecipesTitle')}</h3>
            <p className="text-xs text-lightMuted dark:text-darkMuted leading-relaxed">{t('smartRecipesDesc')}</p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#131A26]/40 shadow-sm border border-slate-100 dark:border-white/5">
            <div className="w-8 h-8 rounded-lg bg-accent-coral/10 flex items-center justify-center mb-4">
              <Leaf className="w-4 h-4 text-accent-coral" />
            </div>
            <h3 className="font-semibold text-base text-lightText dark:text-white mb-1.5">{t('zeroWasteTitle')}</h3>
            <p className="text-xs text-lightMuted dark:text-darkMuted leading-relaxed">{t('zeroWasteDesc')}</p>
          </div>
        </section>

        {/* LIVE DEMO BENTO GRID SECTION */}
        <section id="demo" className="scroll-mt-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-lightText dark:text-white mb-3">
              {t('realtimeVisionTitle')}
            </h2>
            <p className="text-lightMuted dark:text-darkMuted text-xs">
              {t('realtimeVisionDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Fridge Visual Scan Mock (Left 7-columns) */}
            <div className="lg:col-span-7 rounded-3xl glass-panel p-6 border-lightBorder dark:border-white/10 flex flex-col justify-between overflow-hidden relative min-h-[350px] md:min-h-[450px]">
              <div className="absolute top-0 right-0 left-0 bottom-0 pointer-events-none bg-gradient-to-t from-slate-900/60 dark:from-[#0B0F17]/80 to-transparent z-10" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-30" />

              {/* Viewport UI header */}
              <div className="flex justify-between items-center z-20">
                <span className="text-[10px] font-bold tracking-widest text-accent font-mono bg-white dark:bg-[#0B0F17]/80 border border-accent/20 px-3 py-1 rounded-full uppercase shadow-sm">
                  {t('liveViewport')}
                </span>
                <span className="text-xs text-white font-mono bg-black/40 px-2.5 py-1 rounded">
                  ISO 400 | F/2.8
                </span>
              </div>

              {/* Dynamic simulated bounding boxes overlay */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                <AnimatePresence mode="popLayout">
                  {scanStep === 0 && (
                    <motion.div
                      key="box-1"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-[20%] left-[25%] border border-accent rounded-lg p-2 flex flex-col bg-black/40"
                    >
                      <span className="text-[9px] font-bold text-accent font-mono">Organic Eggs 98%</span>
                    </motion.div>
                  )}
                  {scanStep === 1 && (
                    <motion.div
                      key="box-2"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-[35%] left-[45%] border border-accent rounded-lg p-2 flex flex-col bg-black/40"
                    >
                      <span className="text-[9px] font-bold text-accent font-mono">Baby Spinach 95%</span>
                    </motion.div>
                  )}
                  {scanStep === 2 && (
                    <motion.div
                      key="box-3"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-[45%] right-[20%] border border-accent rounded-lg p-2 flex flex-col bg-black/40"
                    >
                      <span className="text-[9px] font-bold text-accent font-mono">Whole Milk 92%</span>
                    </motion.div>
                  )}
                  {scanStep === 3 && (
                    <motion.div
                      key="box-4"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-[20%] right-[35%] border border-accent rounded-lg p-2 flex flex-col bg-black/40"
                    >
                      <span className="text-[9px] font-bold text-accent font-mono">Cherry Tomatoes 89%</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Scanning status banner */}
              <div className="z-20 bg-white/95 dark:bg-background/90 border border-lightBorder dark:border-white/5 p-4 rounded-2xl flex items-center justify-between shadow-lg backdrop-blur-md mt-auto">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-accent animate-ping" />
                  <span className="text-xs font-semibold tracking-wider uppercase font-mono text-lightText dark:text-white">
                    {t('simulatingCamera')}
                  </span>
                </div>
                <Link
                  to="/detect"
                  className="px-4 py-2 bg-accent text-white hover:bg-emerald-600 text-xs font-bold rounded-lg transition-all"
                >
                  {t('launchApp')}
                </Link>
              </div>
            </div>

            {/* Detected Entities Display (Right 5-columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl glass-panel p-6 border-lightBorder dark:border-white/10 relative overflow-hidden">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-base text-lightText dark:text-white">{t('detectionTags')}</h3>
                  <span className="text-[10px] font-mono text-accent">{t('confidenceThreshold')}</span>
                </div>
                <p className="text-lightMuted dark:text-darkMuted text-xs leading-relaxed">
                  {t('decodedListDesc')}
                </p>
              </div>

              {/* Scan List entries */}
              <div className="space-y-3.5 mb-6">
                {scanItems.map((item, idx) => {
                  const isActive = scanStep === idx;
                  return (
                    <motion.div
                      key={item.name}
                      animate={{
                        borderColor: isActive ? 'rgba(16, 185, 129, 0.4)' : 'rgba(226, 232, 240, 0.5)',
                        backgroundColor: isActive ? 'rgba(16, 185, 129, 0.04)' : 'rgba(255, 255, 255, 0.01)',
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center justify-between p-3 rounded-xl border dark:border-white/5"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                          isActive ? 'border-accent bg-accent/15' : 'border-lightBorder dark:border-white/10 bg-slate-50 dark:bg-white/5'
                        }`}>
                          {idx === 0 && <span className="text-xs">🥚</span>}
                          {idx === 1 && <span className="text-xs">🥬</span>}
                          {idx === 2 && <span className="text-xs">🥛</span>}
                          {idx === 3 && <span className="text-xs">🍅</span>}
                        </div>
                        <div>
                          <p className={`text-xs font-semibold ${isActive ? 'text-accent' : 'text-lightText dark:text-white'}`}>{item.name}</p>
                          <p className="text-[9px] text-lightMuted dark:text-darkMuted font-mono">{item.category}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3.5 font-mono">
                        <div className="flex flex-col items-end">
                          <span className={`text-xs font-bold ${isActive ? 'text-accent' : 'text-lightText dark:text-white'}`}>{item.confidence}</span>
                        </div>
                        {isActive ? (
                          <div className="w-4 h-4 rounded-full bg-accent/25 border border-accent flex items-center justify-center animate-pulse">
                            <Check className="w-2.5 h-2.5 text-accent" />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full bg-slate-100 dark:bg-white/5 border border-lightBorder dark:border-white/10 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-lightMuted/30 dark:text-white/30" />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Hardware Stats badge */}
              <div className="p-3.5 bg-slate-50 dark:bg-white/[0.02] border border-lightBorder dark:border-white/5 rounded-xl flex items-center justify-between text-[10px] font-mono text-lightMuted dark:text-darkMuted">
                <span>{t('gpuAcc')}</span>
                <span className="text-accent">{t('latency')}</span>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW TIMELINE */}
        <section id="about" className="scroll-mt-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-lightText dark:text-white mb-3">
              {t('workflowTitle')}
            </h2>
            <p className="text-lightMuted dark:text-darkMuted text-xs">
              {t('workflowDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Steps Timeline (Left 5-columns) */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {stepsData.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.title}
                    onClick={() => setActiveStep(idx)}
                    className={`text-left p-5 rounded-2xl transition-all duration-300 border focus:outline-none cursor-pointer ${
                      isActive
                        ? 'bg-accent/5 border-accent shadow-sm'
                        : 'border-transparent hover:bg-slate-100/50 dark:hover:bg-white/5 hover:border-lightBorder dark:hover:border-white/5 bg-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2.5 rounded-xl border ${
                        isActive ? 'border-accent bg-accent/15' : 'border-lightBorder dark:border-white/10 bg-slate-50 dark:bg-white/5'
                      }`}>
                        {step.icon}
                      </div>
                      <div>
                        <h4 className={`text-xs md:text-sm font-semibold ${isActive ? 'text-accent' : 'text-lightText dark:text-white'}`}>
                          {step.title}
                        </h4>
                        <p className="text-[10px] text-lightMuted dark:text-darkMuted mt-1 hidden md:block">
                          {t('clickPreview')}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Showcase Visualizer Panel (Right 7-columns) */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-6 border-lightBorder dark:border-white/10 min-h-[350px] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-60 h-60 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1.5 rounded-full border border-accent/25">
                  {t('phaseVisualizer', { step: activeStep + 1 })}
                </span>
                <span className="text-xs text-lightMuted dark:text-darkMuted font-mono">active_node.bin</span>
              </div>

              {/* Dynamic slide preview */}
              <div className="flex-grow flex items-center justify-center p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="w-full"
                  >
                    {activeStep === 0 && (
                      <div className="glass-panel p-5 rounded-2xl border-lightBorder dark:border-white/5 bg-slate-50/20 dark:bg-white/[0.01] flex flex-col items-center text-center space-y-4">
                        <div className="relative w-36 h-36 border border-dashed border-accent/40 rounded-full flex items-center justify-center animate-[spin_30s_linear_infinite]">
                          <Scan className="w-12 h-12 text-accent" />
                          {/* Pulsing rings */}
                          <div className="absolute inset-2 border border-accent/20 rounded-full" />
                          <div className="absolute inset-6 border border-accent/10 rounded-full" />
                        </div>
                        <h4 className="font-semibold text-lightText dark:text-white">Vision Boundary Map</h4>
                        <p className="text-xs text-lightMuted dark:text-darkMuted max-w-sm">
                          Using visual anchors, we detect spatial geometries to segregate clustered ingredients.
                        </p>
                      </div>
                    )}

                    {activeStep === 1 && (
                      <div className="glass-panel p-5 rounded-2xl border-lightBorder dark:border-white/5 bg-slate-50/20 dark:bg-white/[0.01] flex flex-col space-y-4">
                        <div className="flex justify-between items-center border-b border-lightBorder dark:border-white/5 pb-2.5">
                          <span className="text-xs font-semibold text-lightText dark:text-white">Database Cataloging</span>
                          <span className="text-[10px] font-mono text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Catalog Success</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-lightMuted dark:text-darkMuted">Freshness Index:</span>
                            <span className="text-emerald-500 font-mono">92/100 (Optimal)</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-lightMuted dark:text-darkMuted">Expiration Window:</span>
                            <span className="text-lightText dark:text-white">Spinach - 4 days left</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-lightMuted dark:text-darkMuted">Estimated Savings:</span>
                            <span className="text-accent font-bold font-mono">$18.50 / week</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeStep === 2 && (
                      <div className="glass-panel p-5 rounded-2xl border-lightBorder dark:border-white/5 bg-slate-50/20 dark:bg-white/[0.01] flex flex-col space-y-4">
                        <div className="flex items-start space-x-3.5">
                          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                            <ChefHat className="w-4 h-4 text-accent" />
                          </div>
                          <div className={`p-3 rounded-2xl bg-white dark:bg-white/5 border border-lightBorder dark:border-white/10 text-xs text-lightText dark:text-white leading-relaxed ${
                            isRtl ? 'rounded-tr-none' : 'rounded-tl-none'
                          }`}>
                            "I have compiled a recipe: <strong>Truffled Spinach Scrambled Eggs</strong>. Let me know if you would like me to swap the Truffle Oil for standard butter, or scale down the ingredients."
                          </div>
                        </div>
                        <div className="flex justify-end items-start space-x-3.5">
                          <div className="p-3 rounded-2xl bg-accent/15 border border-accent/20 text-xs text-accent leading-relaxed">
                            "Let's substitute butter and increase portions for 4 people instead."
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="text-xs text-lightMuted dark:text-darkMuted text-center mt-4">
                {stepsData[activeStep].description}
              </p>
            </div>
          </div>
        </section>

        {/* CHEF ENDORSEMENTS - Automatic Horizontal Infinite Marquee Carousel */}
        <section className="py-8 bg-slate-50/50 dark:bg-white/[0.01] border-y border-slate-200 dark:border-white/5 overflow-hidden -mx-6">
          <div className="max-w-7xl mx-auto w-full px-6 mb-10 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-lightText dark:text-white mb-3">
              {t('chefEndorsements')}
            </h2>
            <p className="text-lightMuted dark:text-darkMuted text-xs">
              {t('chefEndorsementsDesc')}
            </p>
          </div>

          <div className="relative w-full flex items-center">
            {/* Left & Right gradient masks for premium slider visual */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-lightBg dark:from-darkBg to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-lightBg dark:from-darkBg to-transparent z-10 pointer-events-none" />

            {/* Marquee Row Container */}
            <div className="flex space-x-6 animate-marquee py-4">
              {/* Duplicate the array to allow continuous scroll looping */}
              {[...testimonials, ...testimonials].map((t, idx) => (
                <div 
                  key={idx} 
                  className={`w-[290px] md:w-[350px] p-6 rounded-2xl bg-white dark:bg-[#131A26]/40 shadow-sm border border-slate-100 dark:border-white/5 flex flex-col justify-between shrink-0 ${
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

                  <div className={`flex items-center space-x-3 pt-4 border-t border-slate-150 dark:border-white/5 ${
                    isRtl ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover border border-accent/20" />
                    <div>
                      <h4 className="text-xs font-bold text-lightText dark:text-white">{t.name}</h4>
                      <p className="text-[9px] text-lightMuted dark:text-darkMuted font-medium">{t.role}</p>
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
