import { allDoctors, doctors } from '../constants/site.js';
export const doctorService = {
  getDoctors: () => allDoctors,
  getDoctorById: (id) => allDoctors.find((d) => d.id === id) || null,
  getBookingOptions: () => doctors,
};
export default doctorService;
