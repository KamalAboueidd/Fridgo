import { createSlice } from '@reduxjs/toolkit';

const getActiveUserEmail = () => {
  try {
    const userStr = localStorage.getItem('fridgo_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      return user.email;
    }
  } catch (e) {
    console.error(e);
  }
  return null;
};

const getInitialInventory = () => {
  const email = getActiveUserEmail();
  if (email) {
    const stored = localStorage.getItem(`fridgo_inventory_${email}`);
    if (stored) {
      return JSON.parse(stored);
    }
  }
  return [
    { id: '1', name: 'Organic Eggs', confidence: 0.98, quantity: '6 pcs', category: 'Dairy/Protein', addedAt: new Date().toISOString() },
    { id: '2', name: 'Baby Spinach', confidence: 0.95, quantity: '150g', category: 'Vegetables', addedAt: new Date().toISOString() },
    { id: '3', name: 'Whole Milk', confidence: 0.92, quantity: '1L', category: 'Dairy/Protein', addedAt: new Date().toISOString() },
    { id: '4', name: 'Cherry Tomatoes', confidence: 0.89, quantity: '200g', category: 'Vegetables', addedAt: new Date().toISOString() },
  ];
};

const saveInventory = (items) => {
  const email = getActiveUserEmail();
  if (email) {
    localStorage.setItem(`fridgo_inventory_${email}`, JSON.stringify(items));
  }
};

const initialState = {
  items: getInitialInventory(),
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
      saveInventory(state.items);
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
      saveInventory(state.items);
    },
    removeItem(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveInventory(state.items);
    },
    updateItem(state, action) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
      saveInventory(state.items);
    },
    clearInventory(state) {
      state.items = [];
      saveInventory(state.items);
    },
    loadUserInventory(state) {
      state.items = getInitialInventory();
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
  clearInventory,
  loadUserInventory
} = inventorySlice.actions;

export default inventorySlice.reducer;
