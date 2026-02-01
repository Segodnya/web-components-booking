/**
 * Slot Grid Component
 * Displays available time slots
 */
import { useLanguage } from '../hooks/useLanguage.js';

export function SlotGrid({ slots, selectedSlot, onSelectSlot, loading, disabled }) {
  const { translate } = useLanguage(); // Subscribe to language changes
  if (!slots || slots.length === 0) {
    return (
      <div class="no-slots">
        {loading ? null : <p>{translate('slotPicker.noSlots')}</p>}
      </div>
    );
  }

  const availableSlots = slots.filter((slot) => !slot.booked);

  if (availableSlots.length === 0) {
    return (
      <div class="no-slots">
        <p>{translate('slotPicker.noAvailableSlots')}</p>
      </div>
    );
  }

  return (
    <div class="slot-grid">
      {availableSlots.map((slot) => (
        <button
          key={slot.id}
          class={`slot-button ${selectedSlot?.id === slot.id ? 'selected' : ''}`}
          onClick={() => onSelectSlot(slot)}
          disabled={disabled || loading}
        >
          {slot.time}
        </button>
      ))}
    </div>
  );
}
