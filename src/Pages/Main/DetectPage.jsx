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
  Sparkles,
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
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const [mobileTab, setMobileTab] = useState(1); // 1 = Scanner/Inventory, 2 = Recipes, 3 = AI Assistant
  const [uploadedImage, setUploadedImage] = useState(null);

  return (
    <Layout>
      <div className="w-full max-w-7xl mx-auto px-6 flex flex-col space-y-6 pb-20 md:pb-10 flex-grow">
        
        {/* Page Title & User State info */}
        <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 dark:border-white/5 pb-4 ${
          isRtl ? 'sm:flex-row-reverse text-right' : ''
        }`}>
          <div className={isRtl ? 'flex flex-col items-end' : ''}>
            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-lightText dark:text-white flex items-center gap-2">
              <span>{t('workspaceTitle')}</span>
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            </h1>
            <p className="text-[11px] text-lightMuted dark:text-darkMuted mt-0.5">
              {isAuthenticated 
                ? t('welcomeChef', { name: user?.name || user?.email.split('@')[0] }) 
                : t('guestMode')
              }
            </p>
          </div>
          <div className={`flex gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
            {inventory.length > 0 && (
              <button
                onClick={() => {
                  dispatch(clearInventory());
                  showToast(t('inventoryWiped'), 'warning');
                }}
                className="px-4 py-2 border border-rose-500/20 text-rose-500 text-xs font-semibold rounded-xl hover:bg-rose-500/10 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t('clearAll')}</span>
              </button>
            )}
            {!isAuthenticated && (
              <Link
                to="/login"
                className="px-4 py-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-lightBorder dark:border-white/10 text-lightText dark:text-white text-xs font-semibold rounded-xl transition-all animate-pulse"
              >
                {t('syncAccount')}
              </Link>
            )}
          </div>
        </div>

        {/* DESKTOP BENTO GRID (Visible >= 768px) - Column orders remain fixed */}
        <div className="hidden md:grid grid-cols-12 gap-6 items-stretch">
          
          {/* Column Left (Col-Span-5) */}
          <div className="col-span-5 flex flex-col gap-6">
            <VisionBox
              uploadedImage={uploadedImage}
              setUploadedImage={setUploadedImage}
            />
            <InventoryPanel />
          </div>

          {/* Column Right (Col-Span-7) */}
          <div className="col-span-7 flex flex-col gap-6">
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
                  <RecipeFeed />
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
          <div className="fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-[#0B0F17] border-t border-lightBorder dark:border-white/5 px-6 py-3.5 flex justify-around items-center backdrop-blur-lg shadow-lg">
            <Link
              to="/"
              className="flex flex-col items-center space-y-1 text-lightMuted dark:text-darkMuted hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-[9px] font-medium tracking-wide">{t('home')}</span>
            </Link>

            <button
              onClick={() => setMobileTab(1)}
              className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${
                mobileTab === 1 ? 'text-accent' : 'text-lightMuted dark:text-darkMuted'
              }`}
            >
              <Camera className="w-5 h-5" />
              <span className="text-[9px] font-medium tracking-wide">{isRtl ? 'المسح' : 'Scanner'}</span>
            </button>

            <button
              onClick={() => setMobileTab(2)}
              className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${
                mobileTab === 2 ? 'text-accent' : 'text-lightMuted dark:text-darkMuted'
              }`}
            >
              <ChefHat className="w-5 h-5" />
              <span className="text-[9px] font-medium tracking-wide">{isRtl ? 'الوصفات' : 'Recipes'}</span>
            </button>

            <button
              onClick={() => setMobileTab(3)}
              className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${
                mobileTab === 3 ? 'text-accent' : 'text-lightMuted dark:text-darkMuted'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-[9px] font-medium tracking-wide">{isRtl ? 'المساعد' : 'Assistant'}</span>
            </button>
          </div>
        </div>

      </div>
    </Layout>
  );
}
