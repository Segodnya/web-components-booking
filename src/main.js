/**
 * Main Application Entry Point
 * Handles dynamic imports and hydration
 */

// Dynamic imports with error handling
async function initializeApp() {
  try {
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
      console.log('✓ App initialized and hydrated');
    }
  } catch (error) {
    console.error('Failed to initialize app:', error);
  }
}

// Start the app
initializeApp();
