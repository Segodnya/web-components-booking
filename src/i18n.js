/**
 * Internationalization (i18n) Module
 * Handles dynamic language loading and translation
 */

// Import only English as fallback (always loaded)
import enLocale from './locales/en.js';

let translations = {};
let currentLanguage = 'en';
const supportedLanguages = ['en', 'es', 'pt'];
const listeners = new Set();

// Cache for loaded languages
const loadedLanguages = {
  en: enLocale, // English is always loaded as fallback
};

/**
 * Load language translations dynamically
 * EN is preloaded, ES and PT are loaded on demand
 */
async function loadLanguage(lang) {
  try {
    // Return cached language if already loaded
    if (loadedLanguages[lang]) {
      return loadedLanguages[lang];
    }

    // Dynamically import the language file
    let locale;
    switch (lang) {
      case 'es':
        locale = (await import('./locales/es.js')).default;
        break;
      case 'pt':
        locale = (await import('./locales/pt.js')).default;
        break;
      case 'en':
        locale = enLocale;
        break;
      default:
        throw new Error(`Locale not found: ${lang}`);
    }

    // Cache the loaded language
    loadedLanguages[lang] = locale;
    return locale;
  } catch (error) {
    console.error(`Failed to load language: ${lang}`, error);
    // Fallback to English
    if (lang !== 'en') {
      return await loadLanguage('en');
    }
    return enLocale;
  }
}

/**
 * Set the current language
 */
export async function setLanguage(lang) {
  if (!supportedLanguages.includes(lang)) {
    console.warn(`Language ${lang} not supported, falling back to English`);
    lang = 'en';
  }

  currentLanguage = lang;
  translations = await loadLanguage(lang);

  // Store language preference in localStorage
  localStorage.setItem('preferredLanguage', lang);

  // Notify all listeners about language change
  notifyListeners();

  return translations;
}

/**
 * Get nested translation by key path (e.g., 'header.title')
 */
export function translate(keyPath, replacements = {}) {
  const keys = keyPath.split('.');
  let value = translations;

  for (const key of keys) {
    if (value && typeof value === 'object') {
      value = value[key];
    } else {
      value = undefined;
      break;
    }
  }

  // Fallback to key if translation not found
  if (value === undefined) {
    console.warn(`Translation not found for key: ${keyPath}`);
    return keyPath;
  }

  // Replace placeholders like {length}
  if (typeof value === 'string' && Object.keys(replacements).length > 0) {
    Object.keys(replacements).forEach((key) => {
      value = value.replace(`{${key}}`, replacements[key]);
    });
  }

  return value;
}

/**
 * Get current language
 */
export function getCurrentLanguage() {
  return currentLanguage;
}

/**
 * Get all supported languages
 */
export function getSupportedLanguages() {
  return supportedLanguages;
}

/**
 * Register a listener for language changes
 */
export function onLanguageChange(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/**
 * Notify all listeners about language change
 */
function notifyListeners() {
  listeners.forEach((callback) => callback(currentLanguage, translations));
}

/**
 * Initialize i18n with stored or default language
 */
export async function initI18n() {
  const storedLang = localStorage.getItem('preferredLanguage') || 'en';
  await setLanguage(storedLang);
  return { currentLanguage, translations };
}
