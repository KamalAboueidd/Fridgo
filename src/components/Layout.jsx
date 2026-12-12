import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { loadUserInventory } from '../store/inventorySlice';
import { loadUserChat } from '../store/chatSlice';
import { useLanguage } from '../hooks/LanguageContext';
import { Menu, X, Globe, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../assets/logo.PNG';

export default function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [navVisible, setNavVisible] = useState(true);

  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { language, setLanguage, t, isRtl } = useLanguage();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(loadUserInventory());
    dispatch(loadUserChat());
    navigate('/');
  };

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: language === 'en' ? 'Nutrition' : 'السعرات', path: '/nutrition' },
    { name: t('about'), path: '#about' },
    { name: t('features'), path: '#features' },
    { name: language === 'en' ? 'FAQ' : 'الأسئلة', path: '#faq' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Auto-hide/show navbar based on scroll direction
      if (currentScrollY < 20) {
        setNavVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setNavVisible(false); // scrolling down
      } else {
        setNavVisible(true); // scrolling up
      }
      
      setLastScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 20);
      setShowScrollTop(currentScrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, path) => {
    if (path.startsWith('#')) {
      e.preventDefault();
      const targetId = path.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
      } else {
        navigate('/');
        setMobileMenuOpen(false);
      }
    } else {
      e.preventDefault();
      navigate(path);
      setMobileMenuOpen(false);
    }
  };

  const mockUser = {
    name: language === 'en' ? 'Ahmad' : 'أحمد',
    email: 'ahmad@fridgo.com',
    avatar: '/neutral_avatar.png',
    role: language === 'en' ? 'Pro Chef' : 'شيف محترف',
    location: language === 'en' ? 'Cairo, Egypt' : 'القاهرة، مصر',
    status: language === 'en' ? 'Online Now' : 'نشط الآن'
  };

  const activeUser = isAuthenticated ? {
    name: user?.name || user?.email.split('@')[0],
    email: user?.email,
    avatar: '/neutral_avatar.png',
    role: language === 'en' ? 'Pro Chef' : 'شيف محترف',
    location: language === 'en' ? 'Cairo, Egypt' : 'القاهرة، مصر',
    status: language === 'en' ? 'Online Now' : 'نشط الآن'
  } : mockUser;

  const renderUserMenu = () => (
    <div 
      className="relative flex flex-col items-center justify-center cursor-pointer"
      onMouseEnter={() => setUserMenuOpen(true)}
      onMouseLeave={() => setUserMenuOpen(false)}
      onClick={() => setUserMenuOpen(!userMenuOpen)}
    >
      <div className="relative">
        <img 
          src={activeUser.avatar} 
          alt={activeUser.name}
          className="w-8 h-8 rounded-full border border-accent object-cover animate-fade-in" 
        />
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-white dark:border-darkBg rounded-full"></span>
      </div>
      <span className="text-[9px] font-extrabold text-lightMuted dark:text-darkMuted mt-0.5 tracking-wide max-w-[60px] truncate">
        {activeUser.name}
      </span>
      
      <AnimatePresence>
        {userMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`absolute top-full mt-2.5 z-50 w-64 glass-panel bg-white/95 dark:bg-[#121214]/95 rounded-2xl p-4 shadow-xl text-left ${
              isRtl ? 'right-auto -left-4 md:-left-16 text-right' : '-right-4 md:-right-16 text-left'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`absolute -top-1.5 w-3 h-3 bg-white dark:bg-[#121214] rotate-45 ${
              isRtl ? 'left-8 md:left-20' : 'right-8 md:right-20'
            }`}></div>
            
            <div className={`flex items-center gap-3.5 mb-4 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <img 
                src={activeUser.avatar} 
                alt={activeUser.name} 
                className="w-12 h-12 rounded-full border border-accent object-cover"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-extrabold text-lightText dark:text-white truncate">
                  {activeUser.name}
                </span>
                <span className="text-[10px] text-lightMuted dark:text-darkMuted truncate">
                  {activeUser.email}
                </span>
              </div>
            </div>
            
            <div className="space-y-2.5 border-t border-slate-100 dark:border-white/5 pt-3.5 text-[10px] font-medium text-lightMuted dark:text-darkMuted">
              <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span>{isRtl ? 'الحالة:' : 'Status:'}</span>
                <span className="flex items-center gap-1.5 font-bold text-emerald-500">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  {activeUser.status}
                </span>
              </div>
              
              <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span>{isRtl ? 'الرتبة:' : 'Role:'}</span>
                <span className="font-bold text-accent">{activeUser.role}</span>
              </div>
              
              <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span>{isRtl ? 'الموقع:' : 'Location:'}</span>
                <span className="font-bold text-lightText dark:text-white">{activeUser.location}</span>
              </div>
            </div>

            {isAuthenticated && (
              <button
                onClick={() => {
                  setUserMenuOpen(false);
                  handleLogout();
                }}
                className={`w-full mt-4 py-2.5 bg-red-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${
                  isRtl ? 'flex-row-reverse' : ''
                }`}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t('logout')}</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const isLandingPage = location.pathname === '/';
  const isOverDarkHero = isLandingPage && !isScrolled;
  const navTextClass = isOverDarkHero
    ? 'text-white hover:text-zinc-300'
    : 'text-lightText dark:text-white hover:text-lightMuted dark:hover:text-darkMuted';

  return (
    <div className={`min-h-screen w-full overflow-x-clip bg-darkBg text-darkText transition-colors duration-350 flex flex-col selection:bg-accent/30 selection:text-white ${isRtl ? 'font-sans' : ''}`}>
      
      {/* Navigation Header with slide animation on scroll */}
      <header className={`fixed top-0 left-0 right-0 z-50 w-full px-6 py-4 flex justify-center transition-all duration-500 ${
        navVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}>
        <nav className={`w-full max-w-7xl px-6 py-1.5 transition-all duration-350 rounded-full ${
          isScrolled 
            ? 'glass-panel shadow-sm dark:shadow-2xl backdrop-blur-md bg-white/80 dark:bg-[#121214]/90' 
            : 'bg-transparent shadow-none'
        }`}>
          
          {/* Desktop Grid Layout (Hidden on Mobile) */}
          <div className="hidden md:grid grid-cols-3 items-center w-full">
            
            {/* Left Column: Nav Links */}
            <div className={`flex items-center space-x-6 ${isRtl ? 'space-x-reverse' : ''}`}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className={`text-xs font-bold tracking-wider transition-colors duration-200 cursor-pointer uppercase ${navTextClass}`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Center Column: Logo */}
            <div className="flex justify-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <img
                  src={logoImg}
                  className="h-14 md:h-16 w-auto filter dark:brightness-110 dark:contrast-125 transition-transform duration-300 group-hover:scale-105"
                  alt="Fridgo Logo"
                />
              </Link>
            </div>

            {/* Right Column: Actions */}
            <div className={`flex items-center justify-end space-x-3.5 ${isRtl ? 'space-x-reverse' : ''}`}>
              
              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className={`px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 focus:outline-none ${navTextClass}`}
                title="Change Language"
              >
                <Globe className="w-3.5 h-3.5 text-accent" />
                <span className="text-xs font-semibold">{language === 'en' ? 'العربية' : 'EN'}</span>
              </button>

              <Link
                to="/detect"
                className="px-5 py-2 text-xs font-semibold tracking-wider text-white bg-accent rounded-full hover:bg-emerald-600 transition-colors"
              >
                {t('detect')}
              </Link>
            </div>

          </div>

          {/* Mobile Layout (Capsule Header) */}
          <div className="flex md:hidden items-center justify-between w-full">
            <Link to="/" className="flex items-center space-x-2">
              <img
                src={logoImg}
                className="h-10 w-auto filter dark:brightness-110"
                alt="Fridgo Logo"
              />
            </Link>
            
            <div className={`flex items-center gap-3.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`p-2 cursor-pointer flex items-center justify-center focus:outline-none transition-colors ${navTextClass}`}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

        </nav>
      </header>

      {/* MOBILE BOTTOM SHEET WITH BACKDROP */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm md:hidden"
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white dark:bg-[#121214] z-50 px-6 pt-3 pb-8 flex flex-col gap-5 shadow-2xl md:hidden"
            >
              {/* Drag Handle */}
              <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-zinc-700 mx-auto" />

              {/* Sheet Header */}
              <div className={`flex justify-between items-center pb-3 border-b border-slate-100 dark:border-white/5 ${
                isRtl ? 'flex-row-reverse' : ''
              }`}>
                <img
                  src={logoImg}
                  className="h-8 w-auto filter dark:brightness-110"
                  alt="Fridgo Logo"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-lightMuted dark:text-darkMuted hover:text-red-500 cursor-pointer focus:outline-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links List */}
              <div className={`flex flex-col divide-y divide-slate-100 dark:divide-white/5 ${isRtl ? 'text-right' : 'text-left'}`}>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className="py-3 text-sm font-bold text-lightText dark:text-white hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Language Switcher */}
              <div className="border-t border-white/5 pt-4">
                <div className={`flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <span className="text-xs font-bold text-darkMuted">
                    {isRtl ? 'اللغة:' : 'Language:'}
                  </span>
                  <button
                    onClick={toggleLanguage}
                    className="px-2 py-1.5 text-xs font-semibold text-white hover:text-darkMuted transition-colors cursor-pointer focus:outline-none"
                  >
                    {language === 'en' ? 'العربية' : 'English'}
                  </button>
                </div>
              </div>

              {/* Primary Action */}
              <div className="border-t border-white/5 pt-4">
                <Link
                  to="/detect"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-3 text-xs font-bold tracking-wider text-white bg-accent rounded-xl hover:bg-emerald-600 transition-colors"
                >
                  {t('detect')}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={`flex-grow w-full flex flex-col ${
        isLandingPage ? 'pt-0' : 'pt-36 md:pt-40'
      }`}>
        {children}
      </main>

      {/* Footer (Premium Adaptive & Localized) */}
      <footer className="w-full px-6 py-16 border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-[#09090B] text-lightMuted dark:text-darkMuted transition-colors duration-300">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-10 mb-12 text-center md:text-left">
          
          {/* Column 1: Logo & Tagline */}
          <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start space-y-4">
            <img
              src={logoImg}
              className="h-10 w-auto filter dark:brightness-110"
              alt="Fridgo Logo"
            />
            <p className="text-xs leading-relaxed max-w-xs">
              {t('footerTagline')}
            </p>
          </div>

          {/* Column 2: Products */}
          <div className="col-span-1 flex flex-col space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-lightText dark:text-white">{t('footerProducts')}</h4>
            <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="text-xs hover:text-accent transition-colors">{t('footerFeatures')}</a>
            <a href="#chat" onClick={(e) => handleNavClick(e, '#demo')} className="text-xs hover:text-accent transition-colors">{t('footerChat')}</a>
            <a href="#recipes" onClick={(e) => handleNavClick(e, '#demo')} className="text-xs hover:text-accent transition-colors">{t('footerRecipes')}</a>
          </div>

          {/* Column 3: Resources */}
          <div className="col-span-1 flex flex-col space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-lightText dark:text-white">{t('footerResources')}</h4>
            <a href="#api" className="text-xs hover:text-accent transition-colors">{t('footerAPIDocs')}</a>
            <a href="#support" className="text-xs hover:text-accent transition-colors">{t('footerSupport')}</a>
            <a href="#privacy" className="text-xs hover:text-accent transition-colors">{t('privacyPolicy')}</a>
          </div>

        </div>

        {/* Copyright divider */}
        <div className="w-full max-w-7xl mx-auto pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-between text-xs gap-4 text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} Fridgo Inc. All rights reserved.</p>
          <div className="flex justify-center space-x-4">
            <a href="#privacy" className="hover:text-accent transition-colors">{t('privacyPolicy')}</a>
            <a href="#terms" className="hover:text-accent transition-colors">{t('termsOfService')}</a>
          </div>
        </div>
      </footer>

      {/* Scroll-To-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-accent text-white hover:bg-emerald-600 transition-all duration-300 cursor-pointer flex items-center justify-center shadow-lg"
            title="Scroll to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
