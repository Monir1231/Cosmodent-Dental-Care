import { createSlice } from '@reduxjs/toolkit';
const uiSlice = createSlice({
  name: 'ui',
  initialState: { mobileMenuOpen: false, lightboxIndex: null },
  reducers: {
    setMobileMenuOpen: (state, action) => { state.mobileMenuOpen = action.payload; },
    setLightboxIndex: (state, action) => { state.lightboxIndex = action.payload; },
  },
});
export const { setMobileMenuOpen, setLightboxIndex } = uiSlice.actions;
export default uiSlice.reducer;
