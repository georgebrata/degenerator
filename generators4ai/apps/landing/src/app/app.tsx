/**
 * Landing Application Root
 * Main entry point for the landing page application
 */

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Routes, Route } from 'react-router-dom';
import { theme } from '@generators4ai/theme';
import { initI18n } from '@generators4ai/i18n';
import { HomePage } from '../pages/HomePage';
import { AgentsPage } from '../pages/AgentsPage';
import { SoulPage } from '../pages/SoulPage';
import { AboutPage } from '../pages/AboutPage';
import { PricingPage } from '../pages/PricingPage';
import { ContactPage } from '../pages/ContactPage';

// Initialize i18n
initI18n();

export const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/soul" element={<SoulPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </ThemeProvider>
  );
};

export default App;
