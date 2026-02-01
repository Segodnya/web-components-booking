/**
 * useLanguage Hook
 * Manages language state and reactivity
 */
import { useState, useEffect } from 'preact/hooks';
import { translate, onLanguageChange } from '../i18n.js';

export function useLanguage() {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const unsubscribe = onLanguageChange((newLanguage) => {
      setLanguage(newLanguage);
    });

    return () => unsubscribe();
  }, []);

  return { language, translate };
}
