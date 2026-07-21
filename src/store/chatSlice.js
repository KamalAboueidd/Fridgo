import { createSlice } from '@reduxjs/toolkit';

const initialMessages = [
  {
    id: 'msg_1',
    role: 'assistant',
    content: "Hi, I'm Fridgo AI, your culinary assistant! I see you have Organic Eggs, Baby Spinach, Whole Milk, and Cherry Tomatoes in your inventory. Let's make something amazing. You can choose a recipe from the suggested list, or tell me what you're craving and I will customize a recipe for you!",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() // 5 mins ago
  }
];

const initialState = {
  messages: initialMessages,
  loading: false,
  error: null,
  sessionId: 'session_' + Date.now(),
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    sendMessageStart(state) {
      state.loading = true;
    },
    sendMessageSuccess(state, action) {
      state.loading = false;
      state.messages.push(action.payload);
    },
    sendMessageFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    addMessage(state, action) {
      state.messages.push({
        id: 'msg_' + Date.now(),
        timestamp: new Date().toISOString(),
        ...action.payload
      });
    },
    clearChat(state) {
      state.messages = [
        {
          id: 'msg_' + Date.now(),
          role: 'assistant',
          content: "Hi! How can I help you cook with your inventory today?",
          timestamp: new Date().toISOString()
        }
      ];
    }
  }
});

export const {
  sendMessageStart,
  sendMessageSuccess,
  sendMessageFailure,
  addMessage,
  clearChat
} = chatSlice.actions;

export default chatSlice.reducer;
