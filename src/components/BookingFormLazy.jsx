/**
 * Lazy-loaded BookingForm Component
 * This component is code-split separately and loaded on demand
 * Only renders when user has selected a time slot
 */
import { lazy, Suspense } from 'preact/compat';
import { LoadingFallback } from './LazyBoundary.jsx';

// Lazy load the actual BookingForm component - loads only when this component is rendered
const BookingFormComponent = lazy(() => import('./BookingForm.jsx').then((m) => ({ default: m.BookingForm })));

export function BookingFormLazy(props) {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <BookingFormComponent {...props} />
    </Suspense>
  );
}
