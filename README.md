# Booking System - Refactored Architecture

## Overview

This booking system using ES6 modules with dynamic imports.

## Project Structure

```txt
web-components-booking/
├── index.html                    # Minimal entry point (2KB)
├── src/
│   ├── main.js                   # Dynamic imports & app initialization
│   ├── modules/
│   │   ├── notification.js       # Notification system (business logic)
│   │   ├── slot-picker.js        # SlotPicker web component (UI)
│   │   └── booking-form.js       # BookingForm web component (UI)
│   ├── services/
│   │   └── bookingApi.js         # Data access layer (API calls)
│   └── styles/
│       └── global.css            # Global styles & layout
```

## Architecture Overview

### Separation of Concerns

1. **Presentation Layer** (`modules/`)
   - `slot-picker.js` - UI component for time slot selection
   - `booking-form.js` - UI component for booking details form
   - Uses Shadow DOM for encapsulation
   - Contains only UI logic (event handling, rendering)

2. **Business Logic Layer** (`modules/notification.js`)
   - `notification.js` - Notification system for user feedback
   - Independent of UI implementation details
   - Reusable across the application

3. **Data Access Layer** (`services/bookingApi.js`)
   - `bookingApi.js` - All API communication and mock data
   - Abstracts data operations from UI components
   - Easy to replace with real API calls

4. **Styling** (`styles/global.css`)
   - Separated from JavaScript
   - Global styles applied via link tag
   - Component styles encapsulated in Shadow DOM

### Performance Improvements

✅ **Reduced Initial Load**: ~2KB (index.html only)
✅ **Dynamic Imports**: Components loaded on demand via `src/main.js`
✅ **Code Splitting**: Each module is independent and can be cached separately
✅ **Hydration**: App initializes after DOM is ready

## Features

### 1. Mock Data Integration

- All API calls replaced with mock data
- No external API dependencies
- Network delay simulated (500ms) for realistic testing
- Easy to switch to real API by updating `src/services/bookingApi.js`

### 2. Dynamic Module Loading

```javascript
// main.js handles all imports
async function initializeApp() {
  const { NotificationSystem } = await import('./modules/notification.js');
  await import('./modules/slot-picker.js');
  await import('./modules/booking-form.js');
}
```

### 3. Web Components

- Uses native Web Components for encapsulation
- Shadow DOM prevents style pollution
- Custom events for inter-component communication
- No external framework dependencies

## Usage

### For Development

1. Open `index.html` in a modern browser
2. Components dynamically load via ES6 modules
3. Check browser console for initialization logs

### To Integrate Real API

Update `src/services/bookingApi.js`:

```javascript
async getAvailableSlots(date, duration = 60) {
  // Replace mock data with real API call
  const response = await fetch('https://your-api.com/slots', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date, duration })
  });
  return await response.json();
}
```

## Browser Support

- Modern browsers with ES6 module support
- Chrome 67+, Firefox 63+, Safari 10.1+ (partial: Supports "Autonomous custom elements" but not "Customized built-in elements"), Edge 79+
- Web Components native support (Shadow DOM, Custom Elements)

## Future Enhancements

- Add 'Manager' input. 'Manager' and 'Service' fields are hardwired. If user changes service, corresponding manager selects and visa versa.
- Service duration is corresponding to the selected service. We show variants to the user, but the correct is already selected and others are disabled.
- User can select only today and future dates in the date picker. Days without slots are unavailable.
- Implement i18n support. Extract all the texts into separate module. The app should have EN, ES, PT languages. Load only required language bundle, EN as fallback. Add lang switcher in the footer.
- Add service worker for offline support
- Implement state management (e.g., Lit's state management)
- Add end-to-end tests
- Build with Vite for production optimization
- Add TypeScript for type safety
