/**
 * App Root Component
 * Main application component that orchestrates all features
 * Uses lazy loading to optimize initial bundle size
 */
import { useState, useEffect } from 'preact/hooks';
import { useNotification } from '../hooks/useNotification.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { SlotPickerLazy } from './SlotPickerLazy.jsx';
import { BookingFormLazy } from './BookingFormLazy.jsx';
import { Notification } from './Notification.jsx';
import { LoadingSpinner } from './LoadingSpinner.jsx';
import { LanguageSwitcher } from './LanguageSwitcher.jsx';

export function App() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { notification, showNotification, hideNotification } = useNotification();
  const { translate } = useLanguage(); // Subscribe to language changes

  const handleBookingSuccess = (message) => {
    showNotification(message, 'success');
    setSelectedSlot(null);
  };

  const handleError = (message) => {
    showNotification(message, 'error');
  };

  return (
    <div class="app" style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
      <header>
        <h1>
          📅 <span>{translate('header.title')}</span>
        </h1>
        <p>{translate('header.subtitle')}</p>
      </header>

      <main>
        <SlotPickerLazy onSlotSelected={setSelectedSlot} />
        {selectedSlot && <BookingFormLazy selectedSlot={selectedSlot} onBookingSuccess={handleBookingSuccess} onError={handleError} />}
      </main>

      <LoadingSpinner loading={isLoading} />
      <Notification notification={notification} onClose={hideNotification} />

      <footer>
        <p>{translate('footer.copyright')}</p>
        <LanguageSwitcher />
      </footer>
    </div>
  );
}
