import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '@/features/auth/api/authApi';
import { menuApi } from '@/features/menu/api/menuApi'; // 추가
import counterReducer from '@/features/counter/counterSlice';
import authReducer from '@/features/auth/store/authSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      counter: counterReducer,
      auth: authReducer,
      [authApi.reducerPath]: authApi.reducer,
      [menuApi.reducerPath]: menuApi.reducer, // 추가
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['persist/PERSIST'],
        },
      })
        .concat(authApi.middleware)
        .concat(menuApi.middleware), // 추가
  });
};

// ... 나머지 코드