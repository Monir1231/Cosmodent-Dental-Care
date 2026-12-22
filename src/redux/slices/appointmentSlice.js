import { createSlice } from '@reduxjs/toolkit';
const appointmentSlice = createSlice({
  name: 'appointment',
  initialState: { selectedService: '', selectedDoctor: '' },
  reducers: {
    setSelectedService: (state, action) => { state.selectedService = action.payload; },
    setSelectedDoctor: (state, action) => { state.selectedDoctor = action.payload; },
    clearSelectedService: (state) => { state.selectedService = ''; },
  },
});
export const { setSelectedService, clearSelectedService, setSelectedDoctor } = appointmentSlice.actions;
export default appointmentSlice.reducer;
