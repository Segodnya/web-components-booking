/**
 * Slot Picker Web Component
 * Handles time slot selection
 */

import { bookingApi } from '../services/bookingApi.js';
import { notification } from './notification.js';
import { translate, onLanguageChange } from '../i18n.js';

const SLOT_PICKER_TEMPLATE = `
  <style>
    * {
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .slot-picker {
      background: white;
      border-radius: 12px;
      padding: 1rem;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      height: 100%;
    }

    .accordion-header {
      color: #2d3748;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: #f7fafc;
      border: 2px solid #e2e8f0;
      border-radius: 8px 8px 0 0;
      cursor: pointer;
      font-weight: 600;
      user-select: none;
      transition: background 0.2s;
      margin: 0;
      margin-bottom: 0;
      width: 100%;
    }

    .accordion-header:hover {
      background: #edf2f7;
    }

    .accordion-header.active {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .accordion-toggle {
      margin-left: auto;
      transition: transform 0.2s;
      font-size: 0.875rem;
    }

    .accordion-header.active .accordion-toggle {
      transform: rotate(180deg);
    }

    .accordion-content {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease;
    }

    .accordion-content.active {
      max-height: 1000px;
    }

    .slot-picker-content {
      padding: 1rem 0;
      background: white;
      border-radius: 0 0 8px 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }

    h2 {
      color: #2d3748;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin: 0;
    }

    .date-picker {
      margin-bottom: 1rem;
    }

    .date-picker label {
      display: block;
      margin-bottom: 0.5rem;
      color: #4a5568;
      font-weight: 500;
    }

    .date-input {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 0.875rem;
      transition: border-color 0.2s;
    }

    .date-input:focus {
      outline: none;
      border-color: #667eea;
    }

    .date-input:invalid {
      border-color: #fc8181;
    }

    .date-info {
      margin-top: 0.5rem;
      padding: 0.5rem;
      background: #fff5f5;
      border-radius: 4px;
      font-size: 0.875rem;
      color: #c53030;
      display: none;
    }

    .date-info.warning {
      background: #fffaf0;
      color: #c05621;
    }

    .slots-container {
      max-height: 400px;
      overflow-y: auto;
    }

    .slot-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
      gap: 0.75rem;
      margin-top: 1rem;
    }

    .slot-button {
      padding: 0.75rem;
      background: #f7fafc;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      font-weight: 500;
      color: #4a5568;
    }

    .slot-button:hover:not(.booked):not(:disabled) {
      background: #edf2f7;
      border-color: #cbd5e0;
    }

    .slot-button.selected {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .slot-button.booked {
      background: #fed7d7;
      color: #9b2c2c;
      border-color: #fc8181;
      cursor: not-allowed;
      opacity: 0.6;
    }

    .slot-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .no-slots {
      text-align: center;
      padding: 1rem;
      color: #a0aec0;
      font-style: italic;
    }

    .refresh-button {
      margin-top: 1.5rem;
      width: 100%;
      padding: 0.75rem;
      background: #4299e1;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;
    }

    .refresh-button:hover:not(:disabled) {
      background: #3182ce;
    }

    .refresh-button:disabled {
      background: #a0aec0;
      cursor: not-allowed;
    }

    .slot-info {
      margin-top: 1rem;
      padding: 1rem;
      background: #ebf8ff;
      border-radius: 8px;
      border-left: 4px solid #4299e1;
      display: none;
    }

    .slot-info p {
      margin: 0;
      color: #2c5282;
    }
  </style>

  <div class="slot-picker">
    <button class="accordion-header active" id="accordionHeader">
      <h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span data-i18n="slotPicker.title"></span>
      </h2>
      <span class="accordion-toggle">▼</span>
    </button>

    <div class="accordion-content active" id="accordionContent">
      <div class="slot-picker-content">
        <div class="date-picker">
          <label for="date" data-i18n="slotPicker.selectDate"></label>
          <input type="date" id="date" class="date-input">
          <div class="date-info" id="dateInfo"></div>
        </div>

        <div class="slots-container">
          <div class="slot-grid" id="slotGrid"></div>
          <div class="no-slots" id="noSlots" data-i18n="slotPicker.noSlots"></div>
        </div>

        <div class="slot-info" id="slotInfo">
          <p><strong data-i18n="slotPicker.selectedSlot"></strong> <span id="selectedSlotTime"></span></p>
        </div>

        <button class="refresh-button" id="refreshBtn" data-i18n="slotPicker.refresh"></button>
      </div>
    </div>
`;

export class SlotPicker extends HTMLElement {
  constructor() {
    super();
    this.slots = [];
    this.selectedDate = new Date().toISOString().split('T')[0];
    this.selectedSlot = null;
    this.availableDates = new Set();
    this.unsubscribeLanguageChange = null;
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    this.render();
    await this.loadAvailableDates();
    this.setupEventListeners();
    this.loadSlots();
    this.translateUI();

    // Listen for language changes
    this.unsubscribeLanguageChange = onLanguageChange(() => {
      this.translateUI();
    });
  }

  disconnectedCallback() {
    // Clean up language change listener
    if (this.unsubscribeLanguageChange) {
      this.unsubscribeLanguageChange();
    }
  }

  translateUI() {
    // Translate all elements with data-i18n attribute
    this.shadowRoot.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      element.textContent = translate(key);
    });
  }

  render() {
    this.shadowRoot.innerHTML = SLOT_PICKER_TEMPLATE;
    const dateInput = this.shadowRoot.getElementById('date');
    dateInput.value = this.selectedDate;
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  /**
   * Load available dates for the next 60 days
   */
  async loadAvailableDates() {
    try {
      const today = new Date();
      const endDate = new Date();
      endDate.setDate(today.getDate() + 60); // Load 60 days ahead

      const dates = await bookingApi.getAvailableDates(today, endDate, 60);
      this.availableDates = new Set(dates);
    } catch (error) {
      console.error('Error loading available dates:', error);
    }
  }

  /**
   * Validate if the selected date has available slots
   */
  validateDateSelection(date) {
    const dateInfo = this.shadowRoot.getElementById('dateInfo');
    const today = new Date().toISOString().split('T')[0];

    // Check if date is in the past
    if (date < today) {
      dateInfo.textContent = translate('slotPicker.pastDate');
      dateInfo.style.display = 'block';
      dateInfo.classList.remove('warning');
      return false;
    }

    // Check if date has available slots
    if (!this.availableDates.has(date)) {
      dateInfo.textContent = translate('slotPicker.noAvailableSlots');
      dateInfo.classList.add('warning');
      dateInfo.style.display = 'block';
      return false;
    }

    dateInfo.style.display = 'none';
    return true;
  }

  async loadSlots() {
    // Validate date before loading
    if (!this.validateDateSelection(this.selectedDate)) {
      this.slots = [];
      this.renderSlots();
      return;
    }

    try {
      document.getElementById('loading').classList.add('active');
      const response = await bookingApi.getAvailableSlots(this.selectedDate, 60);

      if (!response.success) {
        throw new Error(response.error);
      }

      this.slots = response.data;
      this.renderSlots();
    } catch (error) {
      console.error('Error loading slots:', error);
      notification.show(translate('notifications.loadSlotsError'), 'error');
    } finally {
      document.getElementById('loading').classList.remove('active');
    }
  }

  renderSlots() {
    const slotGrid = this.shadowRoot.getElementById('slotGrid');
    const noSlots = this.shadowRoot.getElementById('noSlots');

    slotGrid.innerHTML = '';

    if (this.slots.length === 0) {
      noSlots.style.display = 'block';
      return;
    }

    noSlots.style.display = 'none';

    this.slots.forEach((slot) => {
      const button = document.createElement('button');
      button.className = `slot-button ${slot.booked ? 'booked' : ''}`;
      button.textContent = slot.time;
      button.disabled = slot.booked;
      button.type = 'button';

      if (!slot.booked) {
        button.addEventListener('click', () => this.selectSlot(slot, button));
      }

      slotGrid.appendChild(button);
    });
  }

  selectSlot(slot, buttonElement) {
    // Remove previous selection
    this.shadowRoot.querySelectorAll('.slot-button').forEach((btn) => {
      btn.classList.remove('selected');
    });

    // Mark as selected
    buttonElement.classList.add('selected');
    this.selectedSlot = slot;

    // Show slot info
    const slotInfo = this.shadowRoot.getElementById('slotInfo');
    const selectedSlotTime = this.shadowRoot.getElementById('selectedSlotTime');

    selectedSlotTime.textContent = `${this.selectedDate} at ${slot.time}`;
    slotInfo.style.display = 'block';

    // Dispatch event to parent
    this.dispatchEvent(
      new CustomEvent('slot-selected', {
        detail: {
          date: this.selectedDate,
          time: slot.time,
          slotId: slot.id,
        },
        bubbles: true,
      }),
    );
  }

  setupEventListeners() {
    const dateInput = this.shadowRoot.getElementById('date');
    const refreshBtn = this.shadowRoot.getElementById('refreshBtn');
    const accordionHeader = this.shadowRoot.getElementById('accordionHeader');
    const accordionContent = this.shadowRoot.getElementById('accordionContent');

    // Accordion header toggle
    accordionHeader.addEventListener('click', () => {
      accordionHeader.classList.toggle('active');
      accordionContent.classList.toggle('active');

      // Emit event when accordion is opened (to close booking form)
      if (accordionHeader.classList.contains('active')) {
        this.dispatchEvent(
          new CustomEvent('step-1-opened', {
            bubbles: true,
          }),
        );
      }
    });

    dateInput.addEventListener('change', (e) => {
      this.selectedDate = e.target.value;
      this.selectedSlot = null;

      // Clear selected slot info when date changes
      const slotInfo = this.shadowRoot.getElementById('slotInfo');
      slotInfo.style.display = 'none';

      this.loadSlots();
    });

    refreshBtn.addEventListener('click', () => {
      this.loadSlots();
    });
  }
}

customElements.define('slot-picker', SlotPicker);
