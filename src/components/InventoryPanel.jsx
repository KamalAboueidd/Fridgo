import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem } from '../store/inventorySlice';
import { useToast } from './ui/Toast';
import { Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { InventorySkeleton } from './ui/Skeleton';
import { useLanguage } from '../hooks/LanguageContext';

export default function InventoryPanel() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { t, isRtl } = useLanguage();
  const { items: inventory, scanning } = useSelector((state) => state.inventory);

  const [showAddForm, setShowAddForm] = useState(false);
  const [manualItemName, setManualItemName] = useState('');
  const [manualItemCategory, setManualItemCategory] = useState('Vegetables');
  const [manualItemQty, setManualItemQty] = useState('');

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!manualItemName.trim()) {
      showToast('Item name is required', 'warning');
      return;
    }
    dispatch(addItem({
      name: manualItemName.trim(),
      category: manualItemCategory,
      quantity: manualItemQty.trim() || '1 unit'
    }));
    showToast(t('itemAdded', { name: manualItemName }), 'success');
    setManualItemName('');
    setManualItemQty('');
    setShowAddForm(false);
  };

  const handleRemoveItem = (id, name) => {
    dispatch(removeItem(id));
    showToast(t('itemRemoved', { name }), 'info');
  };

  return (
    <div className={`glass-panel p-5 rounded-3xl border-lightBorder dark:border-darkBorder flex flex-col flex-grow min-h-[380px] ${
      isRtl ? 'text-right' : 'text-left'
    }`}>
      <div className={`flex justify-between items-center mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
        <div>
          <h3 className="font-bold text-base text-lightText dark:text-white mb-0.5">{t('detectedInventory')}</h3>
          <span className="text-[10px] text-lightMuted dark:text-darkMuted font-mono uppercase tracking-wider">
            {t('ingredientsCataloged', { count: inventory.length })}
          </span>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-1.5 rounded-lg border border-lightBorder dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-lightMuted dark:text-darkMuted hover:text-accent cursor-pointer"
          title={t('addManualItem')}
        >
          {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
      </div>

      {/* Inline Form to add manual item */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddItem}
            className="border border-lightBorder dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] p-4 rounded-2xl mb-4 space-y-3 overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-lightMuted dark:text-darkMuted uppercase mb-1 block">
                  {t('ingredientName')}
                </label>
                <input
                  type="text"
                  required
                  value={manualItemName}
                  onChange={(e) => setManualItemName(e.target.value)}
                  placeholder="e.g. Avocado"
                  className="w-full bg-white dark:bg-white/5 border border-lightBorder dark:border-white/10 rounded-lg p-2 text-xs text-lightText dark:text-white focus:outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-lightMuted dark:text-darkMuted uppercase mb-1 block">
                  {t('ingredientCategory')}
                </label>
                <select
                  value={manualItemCategory}
                  onChange={(e) => setManualItemCategory(e.target.value)}
                  className="w-full bg-white dark:bg-[#131A26] border border-lightBorder dark:border-white/10 rounded-lg p-2 text-xs text-lightText dark:text-white focus:outline-none focus:border-accent"
                >
                  <option value="Vegetables">{isRtl ? 'خضار' : 'Vegetables'}</option>
                  <option value="Dairy/Protein">{isRtl ? 'ألبان وبروتينات' : 'Dairy/Protein'}</option>
                  <option value="Meat/Fish">{isRtl ? 'لحوم وأسماك' : 'Meat/Fish'}</option>
                  <option value="Fruits">{isRtl ? 'فواكه' : 'Fruits'}</option>
                  <option value="Bakery">{isRtl ? 'مخبوزات' : 'Bakery'}</option>
                  <option value="Other">{isRtl ? 'آخر' : 'Other'}</option>
                </select>
              </div>
            </div>
            <div className={`flex gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <input
                type="text"
                placeholder={t('ingredientQty')}
                value={manualItemQty}
                onChange={(e) => setManualItemQty(e.target.value)}
                className="flex-grow bg-white dark:bg-white/5 border border-lightBorder dark:border-white/10 rounded-lg p-2 text-xs text-lightText dark:text-white focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-accent text-white font-bold text-xs rounded-lg hover:shadow-accent-glow cursor-pointer"
              >
                {t('addBtn')}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Catalog Items list */}
      <div className="flex-grow overflow-y-auto max-h-[340px] pr-2 space-y-2">
        {scanning ? (
          <InventorySkeleton />
        ) : inventory.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-200 dark:border-white/5 rounded-2xl bg-slate-50/50 dark:bg-white/[0.01]">
            <span className="text-2xl mb-2">🥬</span>
            <p className="text-xs font-semibold text-lightText dark:text-white">{isRtl ? 'قائمة المخزون فارغة' : 'Your inventory is empty'}</p>
            <p className="text-[10px] text-lightMuted dark:text-darkMuted mt-1">
              {isRtl ? 'ارفع صورة للتلاجة أو أضف مواد يدوياً للبدء' : 'Upload a photo or add items manually to start planning recipes.'}
            </p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {inventory.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`flex items-center justify-between p-3 rounded-xl border border-lightBorder dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01] hover:bg-white dark:hover:bg-white/[0.03] transition-colors ${
                  isRtl ? 'flex-row-reverse' : ''
                }`}
              >
                <div className={`flex items-center space-x-3 ${isRtl ? 'space-x-reverse' : ''}`}>
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <div>
                    <p className="text-xs font-bold text-lightText dark:text-white">{item.name}</p>
                    <p className="text-[10px] text-lightMuted dark:text-darkMuted">
                      {isRtl && item.category === 'Vegetables' ? 'خضار' :
                       isRtl && item.category === 'Dairy/Protein' ? 'ألبان وبروتينات' :
                       isRtl && item.category === 'Meat/Fish' ? 'لحوم وأسماك' :
                       isRtl && item.category === 'Fruits' ? 'فواكه' :
                       isRtl && item.category === 'Bakery' ? 'مخبوزات' :
                       isRtl && item.category === 'Other' ? 'أخرى' :
                       item.category} • {item.quantity}
                    </p>
                  </div>
                </div>

                <div className={`flex items-center space-x-3 ${isRtl ? 'space-x-reverse' : ''}`}>
                  {item.confidence < 1.0 && (
                    <span className="text-[9px] font-mono font-bold text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                      {Math.round(item.confidence * 100)}% {isRtl ? 'مطابقة' : 'Match'}
                    </span>
                  )}
                  <button
                    onClick={() => handleRemoveItem(item.id, item.name)}
                    className="p-1 text-lightMuted dark:text-darkMuted hover:text-rose-400 rounded transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
