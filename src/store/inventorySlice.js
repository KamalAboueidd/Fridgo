import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: '1', name: 'Organic Eggs', confidence: 0.98, quantity: '6 pcs', category: 'Dairy/Protein', addedAt: new Date().toISOString() },
    { id: '2', name: 'Baby Spinach', confidence: 0.95, quantity: '150g', category: 'Vegetables', addedAt: new Date().toISOString() },
    { id: '3', name: 'Whole Milk', confidence: 0.92, quantity: '1L', category: 'Dairy/Protein', addedAt: new Date().toISOString() },
    { id: '4', name: 'Cherry Tomatoes', confidence: 0.89, quantity: '200g', category: 'Vegetables', addedAt: new Date().toISOString() },
  ],
  scanning: false,
  scanError: null,
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    startScan(state) {
      state.scanning = true;
      state.scanError = null;
    },
    scanSuccess(state, action) {
      state.scanning = false;
      state.items = action.payload;
    },
    scanFailure(state, action) {
      state.scanning = false;
      state.scanError = action.payload;
    },
    addItem(state, action) {
      state.items.unshift({
        id: Date.now().toString(),
        confidence: 1.0, // Manual items have 100% confidence
        addedAt: new Date().toISOString(),
        ...action.payload
      });
    },
    removeItem(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateItem(state, action) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    clearInventory(state) {
      state.items = [];
    }
  }
});

export const {
  startScan,
  scanSuccess,
  scanFailure,
  addItem,
  removeItem,
  updateItem,
  clearInventory
} = inventorySlice.actions;

export default inventorySlice.reducer;
