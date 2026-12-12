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
    <div className={`glass-panel p-5 sm:p-6 rounded-3xl flex flex-col flex-grow min-h-[360px] ${
      isRtl ? 'text-right' : 'text-left'
    }`}>
      <div className={`flex justify-between items-center mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
        <div>
          <h3 className="font-bold text-base text-lightText dark:text-white mb-0.5">{t('detectedInventory')}</h3>
          <span className="text-xs text-lightMuted dark:text-darkMuted">
            {t('ingredientsCataloged', { count: inventory.length })}
          </span>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-2 rounded-xl bg-slate-100 dark:bg-[#18181B] hover:bg-slate-200 dark:hover:bg-[#222226] text-lightMuted dark:text-darkMuted hover:text-accent cursor-pointer transition-colors"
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
            className="bg-slate-50 dark:bg-[#18181B] p-4 rounded-2xl mb-4 space-y-3 overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-lightMuted dark:text-darkMuted mb-1 block">
                  {t('ingredientName')}
                </label>
                <input
                  type="text"
                  required
                  value={manualItemName}
                  onChange={(e) => setManualItemName(e.target.value)}
                  placeholder="e.g. Avocado"
                  className="w-full bg-white dark:bg-[#121214] rounded-xl p-2.5 text-xs text-lightText dark:text-white focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-lightMuted dark:text-darkMuted mb-1 block">
                  {t('ingredientCategory')}
                </label>
                <select
                  value={manualItemCategory}
                  onChange={(e) => setManualItemCategory(e.target.value)}
                  className="w-full bg-white dark:bg-[#121214] rounded-xl p-2.5 text-xs text-lightText dark:text-white focus:outline-none focus:ring-1 focus:ring-accent"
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
                className="flex-grow bg-white dark:bg-[#121214] rounded-xl p-2.5 text-xs text-lightText dark:text-white focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-accent hover:bg-emerald-600 text-white font-bold text-xs rounded-xl cursor-pointer transition-colors"
              >
                {t('addBtn')}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Catalog Items list */}
      <div className="flex-grow overflow-y-auto max-h-[340px] pr-1 space-y-2.5">
        {scanning ? (
          <InventorySkeleton />
        ) : inventory.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-slate-50 dark:bg-[#18181B]">
            <p className="text-xs font-semibold text-lightText dark:text-white">{isRtl ? 'قائمة المخزون فارغة' : 'Your inventory is empty'}</p>
            <p className="text-[11px] text-lightMuted dark:text-darkMuted mt-1">
              {isRtl ? 'ارفع صورة للثلاجة أو أضف مواد يدوياً للبدء' : 'Upload a photo or add items manually to start planning recipes.'}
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
                className={`flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-[#18181B] hover:bg-slate-100/80 dark:hover:bg-[#1E1E22] transition-colors ${
                  isRtl ? 'flex-row-reverse' : ''
                }`}
              >
                <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-lightText dark:text-white">{item.name}</p>
                    <p className="text-[11px] text-lightMuted dark:text-darkMuted mt-0.5">
                      {isRtl && item.category === 'Vegetables' ? 'خضار' :
                       isRtl && item.category === 'Dairy/Protein' ? 'ألبان وبروتينات' :
                       isRtl && item.category === 'Meat/Fish' ? 'لحوم وأسماك' :
                       isRtl && item.category === 'Fruits' ? 'فواكه' :
                       isRtl && item.category === 'Bakery' ? 'مخبوزات' :
                       isRtl && item.category === 'Other' ? 'أخرى' :
                       item.category} · {item.quantity}
                    </p>
                  </div>
                </div>

                <div className={`flex items-center gap-2.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  {item.confidence < 1.0 && (
                    <span className="text-[11px] font-semibold text-accent bg-accent/10 px-2.5 py-0.5 rounded-full">
                      {Math.round(item.confidence * 100)}%
                    </span>
                  )}
                  <button
                    onClick={() => handleRemoveItem(item.id, item.name)}
                    className="p-1.5 text-lightMuted dark:text-darkMuted hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                    title="Remove item"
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
