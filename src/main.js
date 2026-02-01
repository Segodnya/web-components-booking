/**
 * Main Application Entry Point
 * Handles dynamic imports and hydration
 */

import { initI18n, setLanguage, translate } from './i18n.js';

// Dynamic imports with error handling
async function initializeApp() {
  try {
    // Initialize i18n first
    await initI18n();

    // Import modules
    const { NotificationSystem } = await import('./modules/notification.js');
    await import('./modules/slot-picker.js');
    await import('./modules/booking-form.js');

    // Initialize notification system
    const notification = new NotificationSystem();

    // Ensure DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        hydrate();
      });
    } else {
      hydrate();
    }

    function hydrate() {
      // Translate all elements with data-i18n attribute
      translatePage();

      // Setup language switcher
      setupLanguageSwitcher();

      console.log('✓ App initialized and hydrated');
    }
  } catch (error) {
    console.error('Failed to initialize app:', error);
  }
}

/**
 * Translate all elements in the page with data-i18n attribute
 */
function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    const translation = translate(key);

    // Update text content or title attribute
    if (element.tagName === 'TITLE') {
      element.textContent = translation;
    } else {
      element.textContent = translation;
    }
  });
}

/**
 * Setup language switcher functionality
 */
function setupLanguageSwitcher() {
  const languageSelect = document.getElementById('language-select');

  if (languageSelect) {
    // Set current language
    languageSelect.value = localStorage.getItem('preferredLanguage') || 'en';

    // Listen for changes
    languageSelect.addEventListener('change', async (event) => {
      await setLanguage(event.target.value);
      translatePage();

      // Update HTML lang attribute
      document.documentElement.lang = event.target.value;
    });
  }
}

// Start the app
initializeApp();
