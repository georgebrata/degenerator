/**
 * Soul Application Root
 */

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { theme } from '@generators4ai/theme';
import { initI18n } from '@generators4ai/i18n';
import { store } from '../store';
import { initializeAuth } from '../store/slices/authSlice';
import { DashboardPage } from '../pages/DashboardPage';
import { AccountsPage } from '../pages/AccountsPage';
import { AnalysisPage } from '../pages/AnalysisPage';
import { PreviewPage } from '../pages/PreviewPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { AuthCallbackPage } from '../pages/AuthCallbackPage';
import { ProtectedRoute } from '../components/ProtectedRoute';

initI18n();
store.dispatch(initializeAuth());

export const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Routes>
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/accounts" element={<AccountsPage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/preview/:analysisId" element={<PreviewPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
