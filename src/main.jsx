/**
 * Main Application Entry Point
 * Initializes Preact app with TanStack Query and i18n
 */
import { render } from 'preact';
import { initI18n } from './i18n.js';
import { App } from './components/App.jsx';
import { QueryClientWrapper } from './providers/QueryClientWrapper.jsx';

// Initialize application
async function initializeApp() {
  try {
    // Initialize i18n first
    await initI18n();

    // Set initial language
    const preferredLanguage = localStorage.getItem('preferredLanguage') || 'en';
    document.documentElement.lang = preferredLanguage;

    // Render Preact app with QueryClient provider
    render(
      <QueryClientWrapper>
        <App />
      </QueryClientWrapper>,
      document.body
    );

    console.log('✓ App initialized with Preact and TanStack Query');
  } catch (error) {
    console.error('Failed to initialize app:', error);
  }
}

// Start the app
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
