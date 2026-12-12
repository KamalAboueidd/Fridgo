import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem } from '../store/inventorySlice';
import { useToast } from './ui/Toast';
import { Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { InventorySkeleton } from './ui/Skeleton';
import { useLanguage } from '../hooks/LanguageContext';

const INGREDIENT_IMAGE_ALIASES = {
  'organic eggs': 'Eggs',
  'eggs': 'Eggs',
  'egg': 'Eggs',
  'baby spinach': 'Spinach',
  'spinach': 'Spinach',
  'whole milk': 'Milk',
  'milk': 'Milk',
  'cherry tomatoes': 'Cherry Tomatoes',
  'tomatoes': 'Tomatoes',
  'tomato': 'Tomatoes',
  'lemons': 'Lemon',
  'lemon': 'Lemon',
  'herbs': 'Parsley',
  'fennel': 'Fennel Bulb',
  'chicken breast': 'Chicken Breast',
  'chicken': 'Chicken',
  'avocado': 'Avocado',
  'cheese': 'Cheddar Cheese',
  'butter': 'Butter',
  'garlic': 'Garlic',
  'onion': 'Onion',
  'onions': 'Onion',
  'pasta': 'Penne Rigate',
  'rice': 'Rice',
  'oats': 'Oats',
  'banana': 'Banana',
  'bananas': 'Banana',
  'apples': 'Apple',
  'apple': 'Apple',
  'carrots': 'Carrots',
  'carrot': 'Carrots',
  'bread': 'Bread',
  'yogurt': 'Greek Yogurt',
  'greek yogurt': 'Greek Yogurt',
  'salmon': 'Salmon',
};

function getIngredientImageUrl(name = '') {
  const lower = name.trim().toLowerCase();
  const mapped =
    INGREDIENT_IMAGE_ALIASES[lower] ||
    name
      .trim()
      .replace(/^(organic|fresh|baby|whole|raw|sliced|chopped)\s+/i, '');
  return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(mapped)}-Small.png`;
}

function IngredientThumb({ name }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-8 h-8 flex items-center justify-center text-xs font-bold text-accent shrink-0">
        {(name || '?').charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={getIngredientImageUrl(name)}
      alt={name}
      onError={() => setFailed(true)}
      className="w-8 h-8 object-contain shrink-0"
      loading="lazy"
    />
  );
}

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
    <div className={`glass-panel p-4 rounded-2xl flex flex-col flex-1 min-h-0 ${
      isRtl ? 'text-right' : 'text-left'
    }`}>
      <div className={`flex justify-between items-center mb-3 shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}>
        <div>
          <h3 className="font-bold text-sm text-white">{t('detectedInventory')}</h3>
          <span className="text-[11px] text-darkMuted">
            {t('ingredientsCataloged', { count: inventory.length })}
          </span>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-1.5 text-darkMuted hover:text-accent cursor-pointer transition-colors"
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
      <div className="flex-1 overflow-y-auto min-h-0 pr-1">
        {scanning ? (
          <InventorySkeleton />
        ) : inventory.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <p className="text-xs font-semibold text-white">{isRtl ? 'قائمة المخزون فارغة' : 'Your inventory is empty'}</p>
            <p className="text-[11px] text-darkMuted mt-1">
              {isRtl ? 'ارفع صورة للثلاجة أو أضف مواد يدوياً للبدء' : 'Upload a photo or add items manually to start planning recipes.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            <AnimatePresence initial={false}>
              {inventory.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={`flex items-center justify-between py-2.5 transition-colors ${
                    isRtl ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div className={`flex items-center gap-3 min-w-0 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <IngredientThumb name={item.name} />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{item.name}</p>
                      <p className="text-[11px] text-darkMuted mt-0.5 truncate">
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

                  <div className={`flex items-center gap-2.5 shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    {item.confidence < 1.0 && (
                      <span className="text-xs font-semibold text-accent">
                        {Math.round(item.confidence * 100)}%
                      </span>
                    )}
                    <button
                      onClick={() => handleRemoveItem(item.id, item.name)}
                      className="p-1 text-darkMuted hover:text-red-500 transition-colors cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
