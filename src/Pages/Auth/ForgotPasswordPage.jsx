import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../components/ui/Toast';
import { Mail, Loader2, ArrowLeft, ArrowRight } from 'lucide-react';
import Layout from '../../components/Layout';
import { useLanguage } from '../../hooks/LanguageContext';
import logoImg from '../../assets/logo.PNG';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const { t, isRtl, language } = useLanguage();

  React.useEffect(() => {
    document.title = language === 'en'
      ? 'Fridgo | Reset Password'
      : 'Fridgo | استعادة كلمة المرور';
  }, [language]);

  const handleReset = (e) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your email address', 'warning');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast('Recovery instructions sent successfully!', 'success');
      setEmail('');
    }, 1500);
  };

  return (
    <Layout>
      <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-center py-12 relative min-h-[70vh] flex-grow">
        {/* Tech Glowing Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-md w-full space-y-6 bg-white/80 dark:bg-[#131A26]/40 p-8 rounded-3xl border border-slate-200 dark:border-white/5 shadow-lg dark:shadow-2xl relative z-10 backdrop-blur-md">
          <div className="flex flex-col items-center">
            <img
              src={logoImg}
              className="h-10 w-auto filter dark:brightness-110 mb-4"
              alt="Fridgo Logo"
            />
            <h2 className="text-center text-2xl font-black text-lightText dark:text-white tracking-tight">
              {t('forgotPasswordTitle')}
            </h2>
            <p className="mt-1 text-center text-xs text-lightMuted dark:text-darkMuted font-medium">
              {t('forgotPasswordSubtitle')}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleReset}>
            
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

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-xs font-bold rounded-xl text-white bg-accent hover:bg-emerald-600 hover:shadow-accent-glow active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  t('sendRecovery')
                )}
              </button>
            </div>

            <div className="text-center mt-4">
              <Link
                to="/login"
                className={`inline-flex items-center text-xs font-bold text-lightMuted dark:text-darkMuted hover:text-lightText dark:hover:text-white transition-colors ${
                  isRtl ? 'flex-row-reverse' : ''
                }`}
              >
                {isRtl ? <ArrowRight className="w-3.5 h-3.5 ml-2" /> : <ArrowLeft className="w-3.5 h-3.5 mr-2" />}
                <span>{t('backSignin')}</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
