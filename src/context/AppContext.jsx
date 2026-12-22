import { createContext, useContext } from 'react';
import { clinic } from '../constants/site.js';
const AppContext = createContext({ clinic });
export function AppProvider({ children }) {
  return <AppContext.Provider value={{ clinic }}>{children}</AppContext.Provider>;
}
export const useAppContext = () => useContext(AppContext);
export default AppContext;
