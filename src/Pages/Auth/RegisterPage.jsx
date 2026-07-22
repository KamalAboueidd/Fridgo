import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerStart, registerSuccess } from '../../store/authSlice';
import { loadUserInventory } from '../../store/inventorySlice';
import { loadUserChat } from '../../store/chatSlice';
import { useToast } from '../../components/ui/Toast';
import { Eye, EyeOff, Lock, Mail, User, Loader2 } from 'lucide-react';
import Layout from '../../components/Layout';
import { useLanguage } from '../../hooks/LanguageContext';
import logoImg from '../../assets/logo.PNG';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { t, isRtl, language } = useLanguage();

  React.useEffect(() => {
    document.title = language === 'en'
      ? 'Fridgo | Create Account'
      : 'Fridgo | إنشاء حساب جديد';
  }, [language]);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      showToast('Please fill in all fields', 'warning');
      return;
    }
    if (password !== confirmPassword) {
      showToast(isRtl ? 'كلمات المرور غير متطابقة!' : 'Passwords do not match!', 'error');
      return;
    }

    dispatch(registerStart());
    setTimeout(() => {
      dispatch(registerSuccess({
        user: { email, name },
        token: 'mock_jwt_token_xyz_123'
      }));
      dispatch(loadUserInventory());
      dispatch(loadUserChat());
      showToast('Account created! Welcome to Fridgo.', 'success');
      navigate('/detect');
    }, 1200);
  };

  return (
    <Layout>
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-12 relative min-h-[75vh] flex-grow flex items-center justify-center">
        {/* Tech Glowing Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* Form Card */}
          <div className={`flex justify-center w-full ${isRtl ? 'lg:order-2' : 'lg:order-1'}`}>
            <div className="max-w-md w-full space-y-6 bg-white/80 dark:bg-[#131A26]/40 p-8 rounded-3xl shadow-lg dark:shadow-2xl relative z-10 backdrop-blur-md">
              <div className="flex flex-col items-center">
                <img
                  src={logoImg}
                  className="h-10 w-auto filter dark:brightness-110 mb-4"
                  alt="Fridgo Logo"
                />
                <h2 className="text-center text-2xl font-black text-lightText dark:text-white tracking-tight">
                  {t('createAccountTitle')}
                </h2>
                <p className="mt-1 text-center text-xs text-lightMuted dark:text-darkMuted font-medium">
                  {t('createAccountSubtitle')}
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleRegister}>
                <div className="space-y-4">
                  
                  {/* Name field */}
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <label className="text-xs font-bold text-lightMuted dark:text-darkMuted tracking-wider block mb-2 uppercase">
                      {t('fullNameLabel')}
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 flex items-center pointer-events-none text-lightMuted dark:text-darkMuted ${
                        isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'
                      }`}>
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`block w-full py-3 border border-slate-200 dark:border-white/10 rounded-xl bg-white dark:bg-white/[0.02] text-lightText dark:text-white text-xs placeholder-lightMuted/45 dark:placeholder-white/35 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-white/[0.04] transition-all ${
                          isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
                        }`}
                        placeholder={t('placeholderName')}
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <label className="text-xs font-bold text-lightMuted dark:text-darkMuted tracking-wider block mb-2 uppercase">
                      {t('emailAddress')}
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 flex items-center pointer-events-none text-lightMuted dark:text-darkMuted ${
                        isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'
                      }`}>
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`block w-full py-3 border border-slate-200 dark:border-white/10 rounded-xl bg-white dark:bg-white/[0.02] text-lightText dark:text-white text-xs placeholder-lightMuted/45 dark:placeholder-white/35 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-white/[0.04] transition-all ${
                          isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
                        }`}
                        placeholder={t('placeholderEmail')}
                      />
                    </div>
                  </div>

                  {/* Password field */}
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <label className="text-xs font-bold text-lightMuted dark:text-darkMuted tracking-wider block mb-2 uppercase">
                      {t('passwordLabel')}
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 flex items-center pointer-events-none text-lightMuted dark:text-darkMuted ${
                        isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'
                      }`}>
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`block w-full py-3 border border-slate-200 dark:border-white/10 rounded-xl bg-white dark:bg-white/[0.02] text-lightText dark:text-white text-xs placeholder-lightMuted/45 dark:placeholder-white/35 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-white/[0.04] transition-all ${
                          isRtl ? 'pr-10 pl-10' : 'pl-10 pr-10'
                        }`}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={`absolute inset-y-0 flex items-center text-lightMuted dark:text-darkMuted hover:text-lightText dark:hover:text-white transition-colors focus:outline-none cursor-pointer ${
                          isRtl ? 'left-0 pl-3.5' : 'right-0 pr-3.5'
                        }`}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password field */}
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <label className="text-xs font-bold text-lightMuted dark:text-darkMuted tracking-wider block mb-2 uppercase">
                      {isRtl ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 flex items-center pointer-events-none text-lightMuted dark:text-darkMuted ${
                        isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'
                      }`}>
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`block w-full py-3 border border-slate-200 dark:border-white/10 rounded-xl bg-white dark:bg-white/[0.02] text-lightText dark:text-white text-xs placeholder-lightMuted/45 dark:placeholder-white/35 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-white/[0.04] transition-all ${
                          isRtl ? 'pr-10 pl-10' : 'pl-10 pr-10'
                        }`}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className={`absolute inset-y-0 flex items-center text-lightMuted dark:text-darkMuted hover:text-lightText dark:hover:text-white transition-colors focus:outline-none cursor-pointer ${
                          isRtl ? 'left-0 pl-3.5' : 'right-0 pr-3.5'
                        }`}
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-xs font-bold rounded-xl text-white bg-accent hover:bg-emerald-600 hover:shadow-accent-glow active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer focus:outline-none focus:ring-0"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                    ) : (
                      t('createAccountButton')
                    )}
                  </button>
                </div>

                {/* Divider */}
                <div className="flex items-center justify-between my-4">
                  <div className="h-px bg-slate-200 dark:bg-white/10 flex-grow" />
                  <span className="text-[10px] uppercase font-bold text-lightMuted dark:text-darkMuted px-3.5 font-mono">
                    {isRtl ? 'أو' : 'OR'}
                  </span>
                  <div className="h-px bg-slate-200 dark:bg-white/10 flex-grow" />
                </div>

                {/* Google Sign-in */}
                <button
                  type="button"
                  onClick={() => showToast(isRtl ? 'جاري تسجيل الدخول عبر Google...' : 'Google Authentication active...', 'info')}
                  className="w-full flex items-center justify-center py-3 px-4 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-xs font-bold text-lightText dark:text-white transition-all cursor-pointer focus:outline-none focus:ring-0 focus:ring-transparent focus:border-slate-200 dark:focus:border-white/10"
                >
                  <svg className={`w-4 h-4 shrink-0 ${isRtl ? 'ml-2' : 'mr-2'}`} viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 15 0 12 0 7.35 0 3.37 2.67 1.44 6.56l3.86 3C6.21 6.87 8.9 5.04 12 5.04z" />
                    <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.67-5.02 3.67-8.64z" />
                    <path fill="#FBBC05" d="M5.3 14.56c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28L1.44 7C.52 8.84 0 10.88 0 13s.52 4.16 1.44 6l3.86-3.04z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.97-1.07 7.96-2.91l-3.76-2.91c-1.1.74-2.5 1.18-4.2 1.18-3.1 0-5.79-1.83-6.7-4.52l-3.86 3C3.37 21.33 7.35 24 12 24z" />
                  </svg>
                  <span>{isRtl ? 'إنشاء حساب باستخدام Google' : 'Sign up with Google'}</span>
                </button>

                <div className="text-center text-xs text-lightMuted dark:text-darkMuted mt-4 font-medium">
                  {t('alreadyAccount')}{' '}
                  <Link to="/login" className="font-bold text-accent hover:underline">
                    {t('signIn')}
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className={`hidden lg:flex flex-col justify-center gap-8 relative h-full min-h-[450px] ${
            isRtl ? 'lg:order-1' : 'lg:order-2'
          }`}>
            {/* Tech Glowing Accent behind the visual */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className={`relative z-10 flex flex-col gap-4 ${isRtl ? 'items-end text-right' : 'items-start text-left'}`}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                {t('aiVisionActive')}
              </div>
              <h3 className="text-3xl font-black text-lightText dark:text-white tracking-tight leading-tight">
                {isRtl ? 'تصنيف وحفظ المخزون' : 'Catalog & Save Inventory'}
              </h3>
              <p className="text-sm text-lightMuted dark:text-darkMuted leading-relaxed max-w-md">
                {isRtl 
                  ? 'أنشئ حسابك الآن لتتبع كل مكون في ثلاجتك والحصول على إشعارات فترات الصلاحية قبل انتهاء صلاحيتها.' 
                  : 'Create your account to trace every single item in your fridge and catalog freshness windows before they expire.'}
              </p>
            </div>

            {/* Main Floating Image */}
            <div className="relative z-10 w-full overflow-hidden rounded-3xl shadow-2xl bg-white/50 dark:bg-white/[0.02] backdrop-blur-sm aspect-[16/10] group">
              <img
                src="/fridge_smart_scan_hero.png"
                alt="Cataloging fridge"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 h-0.5 bg-accent/70 shadow-[0_0_8px_#10b981] animate-scan-line pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
