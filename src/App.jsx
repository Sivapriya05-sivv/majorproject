import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { ClassroomTVProvider } from './contexts/ClassroomTVContext';
import AudioNavigationListener from './components/common/AudioNavigationListener';
import AppRoutes from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter>
      <AudioNavigationListener />
      <LanguageProvider>
        <AccessibilityProvider>
          <AuthProvider>
            <ClassroomTVProvider>
              <AppRoutes />
            </ClassroomTVProvider>
          </AuthProvider>
        </AccessibilityProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
