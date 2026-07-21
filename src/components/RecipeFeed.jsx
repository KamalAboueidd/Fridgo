import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchRecipesStart,
  fetchRecipesSuccess,
  fetchRecipesFailure,
  selectRecipe,
  saveRecipe,
  unsaveRecipe
} from '../store/recipesSlice';
import { addMessage, sendMessageStart, sendMessageSuccess } from '../store/chatSlice';
import { useToast } from './ui/Toast';
import { getApiUrl } from '../utils/api';
import { ChefHat, Clock, Flame, Sparkles, Heart } from 'lucide-react';
import { RecipeSkeleton } from './ui/Skeleton';
import { useLanguage } from '../hooks/LanguageContext';

export default function RecipeFeed() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { t, isRtl } = useLanguage();
  const { items: inventory } = useSelector((state) => state.inventory);
  const { recipes, selectedRecipe, savedRecipes, loading } = useSelector((state) => state.recipes);

  const triggerFetchRecipes = async () => {
    if (inventory.length === 0) {
      showToast('Your inventory is empty. Add ingredients first.', 'warning');
      return;
    }

    dispatch(fetchRecipesStart());
    showToast('AI Chef compiling combinations...', 'info');

    const apiUrl = getApiUrl();
    const ingredients = inventory.map(item => item.name.toLowerCase());

    try {
      const res = await fetch(`${apiUrl}/api/recipes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        body: JSON.stringify({ ingredients }),
      });

      if (!res.ok) {
        throw new Error(`Recipes failed with status ${res.status}`);
      }

      const data = await res.json();

      if (data?.success) {
        const fetched = (data.recipes || []).map((recipe, index) => {
          const matchPercentage = recipe.match_percentage || 100;
          return {
            id: recipe.id || `rec_${Date.now()}_${index}`,
            title: recipe.title || `Recipe ${index + 1}`,
            description: recipe.description || `A delicious dish containing ${recipe.ingredients?.slice(0, 3).join(', ') || 'fresh elements'}.`,
            matchCount: recipe.matched_ingredients?.length || Math.round(matchPercentage / 10),
            matchPercent: matchPercentage,
            prepTime: recipe.prep_time || '15 mins',
            difficulty: recipe.difficulty || 'Medium',
            calories: recipe.calories || '360 kcal',
            image: recipe.image || `https://images.unsplash.com/photo-${
              index === 0 ? '1546069901-ba9599a7e63c' : index === 1 ? '1484723091739-30a097e8f929' : '1567620905732-2d1ec7ab7445'
            }?q=80&w=400&auto=format&fit=crop`,
            matchedIngredients: recipe.matched_ingredients || [],
            otherIngredients: recipe.ingredients?.filter(x => !recipe.matched_ingredients?.includes(x)) || [],
            steps: recipe.directions || recipe.steps || ['Assemble ingredients.', 'Combine and cook.', 'Enjoy!']
          };
        });
        dispatch(fetchRecipesSuccess(fetched));
        showToast(t('recipesGenerated', { count: fetched.length }), 'success');
      } else {
        dispatch(fetchRecipesFailure('No recipes found.'));
        showToast('No matching recipes found.', 'error');
      }
    } catch (err) {
      console.error('Recipes Fetch Error:', err);
      dispatch(fetchRecipesFailure(err.message));
      
      // Simulate local catalog recipes if backend request fails
      setTimeout(() => {
        dispatch(fetchRecipesSuccess(recipes));
      }, 1000);
    }
  };

  const handleSelectRecipe = (recipe) => {
    dispatch(selectRecipe(recipe));
    showToast(t('activeGuide', { title: recipe.title }), 'success');

    // Automatically initialize assistant thread
    dispatch(addMessage({
      role: 'user',
      content: `I want to prepare the "${recipe.title}".`
    }));

    dispatch(sendMessageStart());
    setTimeout(() => {
      dispatch(sendMessageSuccess({
        id: 'msg_res_' + Date.now(),
        role: 'assistant',
        content: `Excellent choice! Let's cook the **${recipe.title}** together.\n\nHere is your first step:\n👉 ${recipe.steps[0]}\n\nDo you have the necessary items ready: **${recipe.matchedIngredients.join(', ')}**? Tell me "next" when you want to proceed!`,
        timestamp: new Date().toISOString()
      }));
    }, 1000);
  };

  const handleToggleSave = (recipe, e) => {
    e.stopPropagation();
    const isSaved = savedRecipes.some(r => r.id === recipe.id);
    if (isSaved) {
      dispatch(unsaveRecipe(recipe.id));
      showToast(t('recipeUnsaved'), 'info');
    } else {
      dispatch(saveRecipe(recipe));
      showToast(t('recipeSaved'), 'success');
    }
  };

  return (
    <div className={`glass-panel p-5 rounded-3xl border-lightBorder dark:border-darkBorder min-h-[380px] flex flex-col justify-between ${
      isRtl ? 'text-right' : 'text-left'
    }`}>
      <div>
        <div className={`flex justify-between items-center mb-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <h3 className={`font-bold text-base text-lightText dark:text-white flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <ChefHat className="w-4 h-4 text-accent" />
            <span>{t('suggestedRecipes')}</span>
          </h3>
          <button
            onClick={triggerFetchRecipes}
            disabled={loading}
            className={`px-3.5 py-1.5 bg-accent hover:bg-emerald-600 hover:shadow-accent-glow text-white text-[10px] font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
              isRtl ? 'flex-row-reverse' : ''
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('findRecipes')}</span>
          </button>
        </div>
        <p className="text-[11px] text-lightMuted dark:text-darkMuted mb-4">
          {t('recipesDesc')}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-y-auto max-h-[320px] pr-1 flex-grow">
        {loading ? (
          <>
            <RecipeSkeleton />
            <RecipeSkeleton />
          </>
        ) : recipes.length === 0 ? (
          <div className="col-span-2 py-12 flex flex-col items-center justify-center text-center text-lightMuted dark:text-darkMuted">
            <ChefHat className="w-8 h-8 text-lightMuted dark:text-darkMuted mb-2 opacity-50" />
            <p className="text-xs">{isRtl ? 'لا يوجد وصفات مقترحة بعد' : 'No suggested recipes yet.'}</p>
            <p className="text-[10px] mt-0.5">{isRtl ? 'انقر على "ابحث عن وصفات" أعلاه للبدء' : 'Click "Find Recipes" above to check culinary matches.'}</p>
          </div>
        ) : (
          recipes.map((recipe) => {
            const isSelected = selectedRecipe?.id === recipe.id;
            const isSaved = savedRecipes.some(r => r.id === recipe.id);
            return (
              <div
                key={recipe.id}
                onClick={() => handleSelectRecipe(recipe)}
                className={`group relative rounded-2xl border p-4 cursor-pointer flex flex-col justify-between transition-all duration-300 ${
                  isSelected
                    ? 'border-accent bg-accent/5 shadow-accent-glow'
                    : 'glass-panel-interactive border-slate-100 dark:border-white/5 bg-slate-50/20 dark:bg-white/[0.01]'
                }`}
              >
                {/* Save Heart Button */}
                <button
                  onClick={(e) => handleToggleSave(recipe, e)}
                  className={`absolute top-3 right-3 p-1.5 rounded-lg border backdrop-blur-md z-10 transition-all cursor-pointer ${
                    isSaved
                      ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                      : 'bg-black/30 border-white/10 text-white/50 hover:text-white'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-rose-500' : ''}`} />
                </button>

                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <div className="relative w-full h-24 rounded-xl overflow-hidden mb-3 border border-slate-200 dark:border-white/5">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className={`absolute bottom-2 bg-[#0B0F17]/80 px-2 py-0.5 rounded text-[9px] font-bold text-accent font-mono ${
                      isRtl ? 'right-2' : 'left-2'
                    }`}>
                      {recipe.matchPercent}% {isRtl ? 'توافق' : 'MATCH'}
                    </div>
                  </div>

                  <h4 className="font-bold text-xs text-lightText dark:text-white line-clamp-1 mb-1">{recipe.title}</h4>
                  <p className="text-[10px] text-lightMuted dark:text-darkMuted line-clamp-2 leading-relaxed mb-3">{recipe.description}</p>
                </div>

                <div className={`flex justify-between items-center border-t border-slate-100 dark:border-white/5 pt-2 mt-auto ${
                  isRtl ? 'flex-row-reverse' : ''
                }`}>
                  <div className={`flex items-center space-x-2 text-[9px] font-mono text-lightMuted dark:text-darkMuted ${
                    isRtl ? 'space-x-reverse' : ''
                  }`}>
                    <span className="flex items-center gap-0.5"><Clock className="w-3 h-3 text-accent" /> {recipe.prepTime}</span>
                    <span className="flex items-center gap-0.5"><Flame className="w-3 h-3 text-orange-400" /> {recipe.calories}</span>
                  </div>
                  <span className={`text-[9px] font-bold tracking-wider text-accent uppercase font-mono group-hover:translate-x-1 transition-transform ${
                    isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`}>
                    {isRtl ? 'طهي <' : 'Cook >'}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
