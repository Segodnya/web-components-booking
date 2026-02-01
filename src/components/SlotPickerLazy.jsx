/**
 * Lazy-loaded SlotPicker Component
 * This component is code-split separately and loaded on demand
 */
import { lazy, Suspense } from 'preact/compat';
import { LoadingFallback } from './LazyBoundary.jsx';

// Lazy load the actual SlotPicker component - loads immediately on app startup
const SlotPickerComponent = lazy(() => import('./SlotPicker.jsx').then((m) => ({ default: m.SlotPicker })));

export function SlotPickerLazy(props) {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <SlotPickerComponent {...props} />
    </Suspense>
  );
}
