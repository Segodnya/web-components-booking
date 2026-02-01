/**
 * Language Switcher Component
 * Allows users to change application language
 */
import { useState, useEffect } from 'preact/hooks';
import { setLanguage, onLanguageChange, translate } from '../i18n.js';

export function LanguageSwitcher() {
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem('preferredLanguage') || 'en'
  );

  useEffect(() => {
    const unsubscribe = onLanguageChange((newLanguage) => {
      setCurrentLanguage(newLanguage);
    });
    return () => unsubscribe();
  }, []);

  const handleLanguageChange = async (e) => {
    const newLanguage = e.target.value;
    await setLanguage(newLanguage);
    document.documentElement.lang = newLanguage;
  };

  return (
    <div class="language-switcher">
      <select id="language-select" onChange={handleLanguageChange} value={currentLanguage}>
        <option value="en">English</option>
        <option value="es">Español</option>
        <option value="pt">Português</option>
      </select>
    </div>
  );
}
