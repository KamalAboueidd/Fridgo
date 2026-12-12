import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useLanguage } from '../hooks/LanguageContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  const { isRtl } = useLanguage();

  return (
    <Layout>
      <div className="w-full max-w-2xl mx-auto px-6 py-24 flex-grow flex flex-col items-center justify-center text-center">
        <span className="text-6xl md:text-8xl font-black text-accent tracking-tight mb-4">
          404
        </span>
        <h1 className="text-2xl md:text-3xl font-extrabold text-lightText dark:text-white mb-3">
          {isRtl ? 'الصفحة غير موجودة' : 'Page not found'}
        </h1>
        <p className="text-xs md:text-sm text-lightMuted dark:text-darkMuted max-w-md leading-relaxed mb-8">
          {isRtl
            ? 'الرابط الذي تحاول الوصول إليه غير موجود أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو فتح مساحة العمل.'
            : 'The page you are looking for does not exist or may have been moved. Head back home or open the workspace.'}
        </p>
        <div className={`flex flex-wrap items-center justify-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <Link
            to="/"
            className={`px-6 py-3 rounded-xl bg-accent hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{isRtl ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </Link>
          <Link
            to="/detect"
            className="px-6 py-3 rounded-xl bg-slate-100 dark:bg-[#18181B] hover:bg-slate-200 dark:hover:bg-[#222226] text-lightText dark:text-white text-xs font-bold transition-colors"
          >
            {isRtl ? 'فتح مساحة العمل' : 'Open Workspace'}
          </Link>
        </div>
      </div>
    </Layout>
  );
}
