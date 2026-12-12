import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { clearInventory } from '../../store/inventorySlice';
import { useToast } from '../../components/ui/Toast';
import Layout from '../../components/Layout';
import VisionBox from '../../components/VisionBox';
import InventoryPanel from '../../components/InventoryPanel';
import RecipeFeed from '../../components/RecipeFeed';
import ChatBox from '../../components/ChatBox';
import { useLanguage } from '../../hooks/LanguageContext';

import {
  Camera,
  MessageSquare,
  ArrowLeft,
  Trash2,
  ChefHat
} from 'lucide-react';

export default function DetectPage() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { t, isRtl, language } = useLanguage();

  React.useEffect(() => {
    document.title = language === 'en'
      ? 'Fridgo | Scan & Workspace'
      : 'Fridgo | لوحة المسح والطهي';
  }, [language]);

  const { items: inventory } = useSelector((state) => state.inventory);

  const [mobileTab, setMobileTab] = useState(1); // 1 = Scanner/Inventory, 2 = Recipes, 3 = Assistant
  const [uploadedImage, setUploadedImageState] = useState(() => {
    try {
      return sessionStorage.getItem('fridgo_uploaded_image') || null;
    } catch {
      return null;
    }
  });
  const [selectedFile, setSelectedFile] = useState(null);

  const setUploadedImage = (img) => {
    setUploadedImageState(img);
    try {
      if (img) {
        sessionStorage.setItem('fridgo_uploaded_image', img);
      } else {
        sessionStorage.removeItem('fridgo_uploaded_image');
      }
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <Layout>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 pb-20 md:py-5 flex flex-col space-y-4 lg:h-[90vh] lg:max-h-[760px] lg:my-auto lg:overflow-hidden flex-grow">

        {/* Compact Workspace Header */}
        <div className={`flex flex-wrap justify-between items-center gap-3 shrink-0 ${
          isRtl ? 'flex-row-reverse text-right' : ''
        }`}>
          <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <Link
              to="/"
              className="text-xs font-semibold text-darkMuted hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <ArrowLeft className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
              <span>{t('home')}</span>
            </Link>
            <div className="h-4 w-px bg-white/10" />
            <div>
              <h1 className="text-lg md:text-xl font-extrabold tracking-tight text-white leading-tight">
                {t('workspaceTitle')}
              </h1>
              <p className="text-[11px] text-darkMuted">
                {t('guestMode')}
              </p>
            </div>
          </div>
          <div className={`flex flex-wrap items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <Link
              to="/nutrition"
              className="text-xs font-semibold text-darkMuted hover:text-white transition-colors"
            >
              {language === 'en' ? 'Nutrition' : 'السعرات'}
            </Link>
            {inventory.length > 0 && (
              <button
                onClick={() => {
                  dispatch(clearInventory());
                  showToast(t('inventoryWiped'), 'warning');
                }}
                className="px-3.5 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-1.5 focus:outline-none"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t('clearAll')}</span>
              </button>
            )}
          </div>
        </div>

        {/* DESKTOP & TABLET BENTO GRID (Fits comfortably in 100vh on laptop) */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">

          {/* Column Left (Col-Span-5 on lg) */}
          <div className="lg:col-span-5 flex flex-col gap-4 min-h-0">
            <VisionBox
              uploadedImage={uploadedImage}
              setUploadedImage={setUploadedImage}
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
            />
            <InventoryPanel />
          </div>

          {/* Column Right (Col-Span-7 on lg) */}
          <div className="lg:col-span-7 flex flex-col gap-4 min-h-0">
            <RecipeFeed />
            <ChatBox />
          </div>
        </div>

        {/* MOBILE RESPONSIVE TABBED VIEW (Visible < 768px) */}
        <div className="md:hidden flex flex-col space-y-4">

          {/* Active Tab Screen */}
          <div className="min-h-[60vh] flex flex-col">
            <AnimatePresence mode="wait">
              {mobileTab === 1 && (
                <motion.div
                  key="mob-tab-1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6 flex-grow flex flex-col"
                >
                  <VisionBox
                    uploadedImage={uploadedImage}
                    setUploadedImage={setUploadedImage}
                    selectedFile={selectedFile}
                    setSelectedFile={setSelectedFile}
                  />
                  <InventoryPanel />
                </motion.div>
              )}

              {mobileTab === 2 && (
                <motion.div
                  key="mob-tab-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6 flex-grow flex flex-col"
                >
                  <RecipeFeed onRecipeSelect={() => setMobileTab(3)} />
                </motion.div>
              )}

              {mobileTab === 3 && (
                <motion.div
                  key="mob-tab-3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6 flex-grow flex flex-col"
                >
                  <ChatBox />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky Bottom Tab Bar */}
          <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#09090B]/95 border-t border-slate-200/70 dark:border-white/5 px-6 py-3 flex justify-around items-center backdrop-blur-lg shadow-lg">
            <Link
              to="/"
              className="flex flex-col items-center space-y-1 text-lightMuted dark:text-darkMuted hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-[10px] font-medium">{t('home')}</span>
            </Link>

            <button
              onClick={() => setMobileTab(1)}
              className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${
                mobileTab === 1 ? 'text-accent' : 'text-lightMuted dark:text-darkMuted'
              }`}
            >
              <Camera className="w-5 h-5" />
              <span className="text-[10px] font-medium">{isRtl ? 'المسح' : 'Scanner'}</span>
            </button>

            <button
              onClick={() => setMobileTab(2)}
              className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${
                mobileTab === 2 ? 'text-accent' : 'text-lightMuted dark:text-darkMuted'
              }`}
            >
              <ChefHat className="w-5 h-5" />
              <span className="text-[10px] font-medium">{isRtl ? 'الوصفات' : 'Recipes'}</span>
            </button>

            <button
              onClick={() => setMobileTab(3)}
              className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${
                mobileTab === 3 ? 'text-accent' : 'text-lightMuted dark:text-darkMuted'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-[10px] font-medium">{isRtl ? 'المساعد' : 'Assistant'}</span>
            </button>
          </div>
        </div>

      </div>
    </Layout>
  );
}
