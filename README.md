# Booking System - Preact & React Hook Form

## Overview

A booking system built with **Preact**, **React Hook Form**, and **TanStack Query** for efficient state management and form validation. Features multi-language support (English, Spanish, Portuguese) with lazy loading and optimized bundle size.

## Project Structure

```txt
web-components-booking/
├── index.html                    # Entry point
├── src/
│   ├── main.jsx                  # Preact app initialization
│   ├── i18n.js                   # i18n setup & configuration
│   ├── components/
│   │   ├── App.jsx               # Root app component
│   │   ├── BookingForm.jsx       # Booking form with react-hook-form
│   │   ├── SlotPicker.jsx        # Slot selection component
│   │   ├── SlotGrid.jsx          # Grid display for time slots
│   │   ├── FormField.jsx         # Form field wrapper
│   │   ├── Accordion.jsx         # Accordion component
│   │   ├── Notification.jsx      # Toast notifications
│   │   ├── LoadingSpinner.jsx    # Loading indicator
│   │   └── LanguageSwitcher.jsx  # Language selection
│   ├── hooks/
│   │   ├── useFormValidation.js  # Form validation hook (react-hook-form)
│   │   ├── useLanguage.js        # Language/i18n hook
│   │   ├── useNotification.js    # Notification system hook
│   │   └── useSlots.js           # Slots management hook
│   ├── locales/
│   │   ├── en.js                 # English translations
│   │   ├── es.js                 # Spanish translations
│   │   └── pt.js                 # Portuguese translations
│   ├── services/
│   │   └── bookingApi.js         # Data access layer (API calls & mock data)
│   └── styles/
│       └── global.css            # Global styles
```

## Architecture Overview

### Technology Stack

- **UI Framework**: Preact 10.28.3
- **Form Management**: React Hook Form 7.71.1
- **Data Fetching**: TanStack Query 5.90.20
- **Build Tool**: Vite 7.3.1
- **Internationalization**: Custom i18n with dynamic imports (EN preloaded, ES/PT on-demand)
- **Module System**: ES6 modules with @preact/preset-vite

### Separation of Concerns

1. **Presentation Layer** (`components/`)
   - Preact components with functional/hook-based architecture
   - `BookingForm.jsx` - Form with react-hook-form validation
   - `SlotPicker.jsx` - Slot selection interface
   - Reusable UI components (FormField, Accordion, Notification, etc.)

2. **State Management** (`hooks/`)
   - `useFormValidation.js` - React Hook Form integration wrapper
   - `useLanguage.js` - i18n context and language switching
   - `useNotification.js` - Toast notification state
   - `useSlots.js` - Availability slots management

3. **Data Access Layer** (`services/bookingApi.js`)
   - All API communication and mock data
   - Abstracts data operations from UI components
   - Easy to replace with real API endpoints

4. **Internationalization** (`locales/` & `i18n.js`)
   - Multi-language support (EN, ES, PT)
   - Dynamic language switching
   - Persistent language preference

5. **Styling** (`styles/global.css`)
   - Global styles applied via link tag
   - BEM-inspired naming conventions
   - Responsive design with flexbox/grid

### Bundle Size Breakdown

Previous web components only approach was ~13 KB, but lacked form validation framework and structured state management.

## Features

### 1. Form Validation with React Hook Form

- Industry-standard form validation library
- Minimal re-renders through performance optimization
- Built-in error handling and field-level validation

### 2. Multi-Language Support (i18n)

- Dynamic language switching without page reload (English, Spanish, Portuguese)
- Persistent language preference (localStorage)
- English preloaded, Spanish/Portuguese loaded on-demand
- Easy to add new languages

### 3. Component-Based Architecture

- Preact functional components with hooks
- Lazy-loaded components for optimal bundle size
- Custom hooks for state management and business logic
- Clear separation between UI and data layers

### 4. Mock Data Integration

- All API calls use mock data in [src/services/bookingApi.js](src/services/bookingApi.js)
- Network delay simulated (500ms) for realistic testing
- Easy to switch to real API endpoints

### 5. Professional UX

- Real-time slot availability display
- Responsive booking form with validation
- Toast notifications for user feedback
- Loading states and spinners
- Accordion sections for organization

## Usage

### For Development

```bash
npm install
npm run dev
```

Vite will start a development server at `http://localhost:5173` with hot module reloading.

### To Build for Production

```bash
npm run build
```

Vite optimizes the bundle with code splitting and minification. Output is in the `dist/` directory.

### To Integrate Real API

Update [src/services/bookingApi.js](src/services/bookingApi.js):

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

### To Add a New Language

1. Create `src/locales/fr.js` with translations
2. Update `src/i18n.js` to load the new language
3. Add to `supportedLanguages` array

| Aspect | Web Components Only | Preact + React Hook Form + Tanstack |
| --- | --- | --- |
| Bundle Size | ~13 KB | ~33.8 KB |
| Initial Load | Faster | Moderate |
| Developer Experience | Minimal boilerplate | Rich ecosystem, excellent DX |
| Form Validation | Manual | Automatic with RHF |
| State Management | Event-based | Hook-based (cleaner) |
| Learning Curve | Lower | Higher |
| Scalability | Limited | Excellent for complex apps |
| Framework Flexibility | Native browser APIs | React ecosystem tools |

**Decision**: The Preact + React Hook Form approach was chosen for better developer experience, built-in form validation, and structured state management—trading some bundle size for maintainability and feature completeness.

Key Implementation Details

- **Lazy Loading**: BookingForm and SlotPicker components are lazy-loaded via `BookingFormLazy.jsx` and `SlotPickerLazy.jsx`
- **TanStack Query**: Used for data fetching and caching
- **i18n**: English is preloaded at startup, Spanish/Portuguese loaded on-demand when selected
- **Mock Data**: Services, managers, and time slots are generated with deterministic randomness
- **Build Optimization**: Vite with terser minification, console logs removed in production

## TODO

- Tailwind
- shadcn/ui
