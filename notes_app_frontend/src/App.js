import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import './styles/theme.css';
import AppRoutes from './routes';

// PUBLIC_INTERFACE
function App() {
  /** App entry: wraps routes with BrowserRouter and theme styles */
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
