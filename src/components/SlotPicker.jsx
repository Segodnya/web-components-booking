/**
 * Slot Picker Component
 * Handles time slot selection
 */
import { useState, useEffect } from 'preact/hooks';
import { useSlots } from '../hooks/useSlots.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { bookingApi } from '../services/bookingApi.js';
import { Accordion } from './Accordion.jsx';
import { SlotGrid } from './SlotGrid.jsx';

const CALENDAR_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;

export function SlotPicker({ onSlotSelected, duration = 60 }) {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [availableDates, setAvailableDates] = useState(new Set());
  const [dateError, setDateError] = useState('');
  const { slots, selectedSlot, setSelectedSlot, loading, error, loadSlots } =
    useSlots(duration);
  const { translate } = useLanguage(); // Subscribe to language changes

  // Load available dates on mount
  useEffect(() => {
    loadAvailableDates();
  }, []);

  // Load slots when date changes
  useEffect(() => {
    if (selectedDate) {
      loadSlots(selectedDate);
    }
  }, [selectedDate]);

  // Notify parent of slot selection
  useEffect(() => {
    onSlotSelected(selectedSlot);
  }, [selectedSlot, onSlotSelected]);

  const loadAvailableDates = async () => {
    const today = new Date();
    const start = new Date(today);
    const end = new Date(today);
    end.setDate(end.getDate() + 30);

    const dates = await bookingApi.getAvailableDateRanges(start, end, duration);
    setAvailableDates(new Set(dates));
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    const selectedDateObj = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDateObj < today) {
      setDateError(translate('slotPicker.pastDate'));
      setSelectedDate(null);
      return;
    }

    setDateError('');
    setSelectedDate(date);
  };

  const handleRefresh = () => {
    if (selectedDate) {
      loadSlots(selectedDate);
      loadAvailableDates();
    }
  };

  return (
    <Accordion
      title={translate('slotPicker.title')}
      icon={CALENDAR_ICON}
      defaultOpen={true}
    >
      <div class="date-picker">
        <label for="date">{translate('slotPicker.selectDate')}</label>
        <input
          type="date"
          id="date"
          class="date-input"
          value={selectedDate}
          onChange={handleDateChange}
          min={new Date().toISOString().split('T')[0]}
        />
        {dateError && (
          <div class="date-info" style={{ display: 'block' }}>
            {dateError}
          </div>
        )}
      </div>

      <div class="slots-container">
        <SlotGrid
          slots={slots}
          selectedSlot={selectedSlot}
          onSelectSlot={setSelectedSlot}
          loading={loading}
        />
      </div>

      {selectedSlot && (
        <div class="slot-info" style={{ display: 'block' }}>
          <p>
            <strong>{translate('slotPicker.selectedSlot')}</strong> {selectedSlot.time}
          </p>
        </div>
      )}

      <button
        class="refresh-button"
        onClick={handleRefresh}
        disabled={loading || !selectedDate}
      >
        {translate('slotPicker.refresh')}
      </button>
    </Accordion>
  );
}
