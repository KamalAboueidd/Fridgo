import { configureStore } from '@reduxjs/toolkit';
import inventoryReducer from './inventorySlice';
import recipesReducer from './recipesSlice';
import chatReducer from './chatSlice';

export const store = configureStore({
  reducer: {
    inventory: inventoryReducer,
    recipes: recipesReducer,
    chat: chatReducer,
  },
});
