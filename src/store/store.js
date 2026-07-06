import { configureStore } from '@reduxjs/toolkit';
import projectReducer from './slices/projectSlice';

export const store = configureStore({
  reducer: {
    projects: projectReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});
