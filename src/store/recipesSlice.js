import { createSlice } from '@reduxjs/toolkit';

const initialRecipes = [
  {
    id: 'rec_1',
    title: 'Truffled Spinach Scrambled Eggs',
    description: 'Elevate your breakfast with fluffy scrambled eggs folded with sautéed spinach and finished with a rich drizzle of truffle oil.',
    matchCount: 3,
    matchPercent: 95,
    prepTime: '10 mins',
    difficulty: 'Easy',
    calories: '280 kcal',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=400&auto=format&fit=crop',
    matchedIngredients: ['Organic Eggs', 'Baby Spinach', 'Whole Milk'],
    otherIngredients: ['Butter', 'Truffle Oil', 'Salt & Pepper'],
    steps: [
      'Whisk organic eggs with whole milk, salt, and freshly cracked black pepper in a small bowl until completely smooth.',
      'Melt butter in a non-stick pan over medium-low heat. Add baby spinach and sauté for 1-2 minutes until wilted.',
      'Pour in the egg mixture. Let it sit for 30 seconds, then gently push the curds from the edges to the center using a spatula.',
      'Remove from heat while eggs are still soft and slightly runny. Plate immediately and finish with a luxurious drizzle of truffle oil.'
    ]
  },
  {
    id: 'rec_2',
    title: 'Fluffy Tomato & Spinach Frittata',
    description: 'An elegant rustic egg dish loaded with blistered cherry tomatoes, sweet spinach, and rich melted cheese.',
    matchCount: 3,
    matchPercent: 92,
    prepTime: '15 mins',
    difficulty: 'Medium',
    calories: '340 kcal',
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?q=80&w=600&auto=format&fit=crop',
    matchedIngredients: ['Organic Eggs', 'Baby Spinach', 'Cherry Tomatoes'],
    otherIngredients: ['Olive Oil', 'Parmesan Cheese', 'Garlic Powder'],
    steps: [
      'Preheat your oven broiler. Whisk the eggs and parmesan cheese together in a medium bowl.',
      'In an oven-safe skillet, heat olive oil over medium heat. Sauté the cherry tomatoes (halved) and spinach until the spinach is wilted.',
      'Pour the egg mixture over the cooked vegetables. Cook undisturbed for 3-4 minutes until the bottom is set.',
      'Transfer the skillet to the oven broiler for 2-3 minutes until the top is puffed and beautifully golden brown.'
    ]
  },
  {
    id: 'rec_3',
    title: 'Creamy Garlic Spinach Pasta',
    description: 'A quick comforting dinner consisting of pasta tossed in a velvety cream sauce made from milk, garlic, and fresh spinach.',
    matchCount: 2,
    matchPercent: 88,
    prepTime: '20 mins',
    difficulty: 'Medium',
    calories: '490 kcal',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=400&auto=format&fit=crop',
    matchedIngredients: ['Baby Spinach', 'Whole Milk'],
    otherIngredients: ['Pasta', 'Garlic', 'Butter', 'Parmesan Cheese', 'Cherry Tomatoes'],
    steps: [
      'Bring a large pot of salted water to a boil. Cook your choice of pasta according to package instructions until al dente.',
      'In a separate pan, melt butter and sauté minced garlic for 1 minute until fragrant. Add cherry tomatoes and cook until softened.',
      'Pour in the whole milk and bring to a simmer. Stir in the parmesan cheese until the sauce thickens slightly.',
      'Drain the pasta and toss it directly into the sauce. Add the fresh baby spinach and stir until it wilts into the creamy pasta.'
    ]
  }
];

const initialState = {
  recipes: initialRecipes,
  savedRecipes: [],
  selectedRecipe: initialRecipes[0],
  loading: false,
  error: null,
};

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    fetchRecipesStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchRecipesSuccess(state, action) {
      state.loading = false;
      state.recipes = action.payload;
    },
    fetchRecipesFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    saveRecipe(state, action) {
      const exists = state.savedRecipes.some(r => r.id === action.payload.id);
      if (!exists) {
        state.savedRecipes.push(action.payload);
      }
    },
    unsaveRecipe(state, action) {
      state.savedRecipes = state.savedRecipes.filter(r => r.id !== action.payload);
    },
    selectRecipe(state, action) {
      state.selectedRecipe = action.payload;
    }
  }
});

export const {
  fetchRecipesStart,
  fetchRecipesSuccess,
  fetchRecipesFailure,
  saveRecipe,
  unsaveRecipe,
  selectRecipe
} = recipesSlice.actions;

export default recipesSlice.reducer;
