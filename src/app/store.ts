import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import { todosApi } from '../features/todos/todosSlice';
import { UserApi } from '../features/profile/profileSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [UserApi.reducerPath]: UserApi.reducer,
    [todosApi.reducerPath]: todosApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todosApi.middleware).concat(UserApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
