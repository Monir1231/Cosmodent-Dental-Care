import { configureStore } from '@reduxjs/toolkit';
import appointmentReducer from './slices/appointmentSlice.js';
import uiReducer from './slices/uiSlice.js';
export const store = configureStore({ reducer: { appointment: appointmentReducer, ui: uiReducer } });
export default store;
