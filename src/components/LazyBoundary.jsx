/**
 * Lazy Loading Boundary Component
 * Provides loading and error fallback UI for lazy-loaded components
 */
import { Suspense } from 'preact/compat';

export function LazyBoundary({ children, fallback }) {
  return <Suspense fallback={fallback || <LoadingFallback />}>{children}</Suspense>;
}

export function LoadingFallback() {
  return (
    <div class="lazy-loading-fallback">
      <div class="spinner-small"></div>
      <p>Loading...</p>
    </div>
  );
}
