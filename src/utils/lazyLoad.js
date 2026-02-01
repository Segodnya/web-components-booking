/**
 * Lazy Loading Utility
 * Helper functions for code splitting and lazy loading components
 */
import { lazy } from 'preact/compat';

/**
 * Dynamically import and lazy load a component
 * Handles both ESM imports and component wrapping
 */
export function lazyLoadComponent(importFn) {
  return lazy(() => importFn());
}

/**
 * Preload a component in the background
 * Useful for anticipating user interactions
 */
export function preloadComponent(importFn) {
  // Start loading but don't await it
  importFn().catch((err) => console.error('Preload error:', err));
}
