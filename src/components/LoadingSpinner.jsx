/**
 * Loading Spinner Component
 * Shows loading state indicator
 */
import { useLanguage } from '../hooks/useLanguage.js';

export function LoadingSpinner({ loading }) {
  const { translate } = useLanguage(); // Subscribe to language changes
  if (!loading) return null;

  return (
    <div class="loading active">
      <div class="spinner"></div>
      <p>{translate('loading.loadingSlots')}</p>
    </div>
  );
}
