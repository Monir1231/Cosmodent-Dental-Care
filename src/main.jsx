import React from 'react';
import { createRoot } from 'react-dom/client';

import { Provider } from 'react-redux';
import App from './App.jsx';
import { store } from './redux/store.js';
import { AppProvider } from './context/AppContext.jsx';
import './index.css';
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
    <BrowserRouter>
      <AppProvider>
          <App />
      </AppProvider>
    </BrowserRouter>
      
    </Provider>
  </React.StrictMode>,
);
