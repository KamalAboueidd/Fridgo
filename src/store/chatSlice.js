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

const getInitialChatMessages = () => {
  const email = getActiveUserEmail();
  if (email) {
    const stored = localStorage.getItem(`fridgo_chat_${email}`);
    if (stored) {
      return JSON.parse(stored);
    }
  }
  return [
    {
      id: 'msg_1',
      role: 'assistant',
      content: "Hi, I'm Fridgo AI, your culinary assistant! I see you have Organic Eggs, Baby Spinach, Whole Milk, and Cherry Tomatoes in your inventory. Let's make something amazing. You can choose a recipe from the suggested list, or tell me what you're craving and I will customize a recipe for you!",
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() // 5 mins ago
    }
  ];
};

const saveChatMessages = (messages) => {
  const email = getActiveUserEmail();
  if (email) {
    localStorage.setItem(`fridgo_chat_${email}`, JSON.stringify(messages));
  }
};

const initialState = {
  messages: getInitialChatMessages(),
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
      saveChatMessages(state.messages);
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
      saveChatMessages(state.messages);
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
      saveChatMessages(state.messages);
    },
    loadUserChat(state) {
      state.messages = getInitialChatMessages();
    }
  }
});

export const {
  sendMessageStart,
  sendMessageSuccess,
  sendMessageFailure,
  addMessage,
  clearChat,
  loadUserChat
} = chatSlice.actions;

export default chatSlice.reducer;
