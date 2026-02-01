/**
 * Booking Form Web Component
 * Handles booking form submission and validation
 */

import { bookingApi } from '../services/bookingApi.js';
import { notification } from './notification.js';
import { translate, onLanguageChange } from '../i18n.js';

const BOOKING_FORM_TEMPLATE = `
  <style>
    * {
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .booking-form {
      background: white;
      border-radius: 12px;
      padding: 1rem;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      height: 100%;
    }

    h2 {
      color: #2d3748;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin: 0;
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
      max-height: 2000px;
    }

    .form-content {
      padding: 1rem 0;
      background: white;
      border-radius: 0 0 8px 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      color: #4a5568;
      font-weight: 500;
    }

    .required::after {
      content: '*';
      color: #fc8181;
      margin-left: 4px;
    }

    input, textarea, select {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 0.875rem;
      transition: border-color 0.2s;
      font-family: inherit;
    }

    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: #667eea;
    }

    input.error, textarea.error, select.error {
      border-color: #fc8181;
    }

    .error-message {
      color: #fc8181;
      font-size: 0.875rem;
      margin-top: 0.25rem;
      display: none;
    }

    .error-message.show {
      display: block;
    }

    .radio-group {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .radio-option {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .radio-option input[type="radio"] {
      width: auto;
    }

    .radio-option input[type="radio"]:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }

    .radio-option:has(input[type="radio"]:disabled) {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .form-row {
      display: flex;
      flex-direction: column;
    }

    .submit-button {
      width: 100%;
      padding: 1rem;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
      margin-top: 1rem;
    }

    .submit-button:hover:not(:disabled) {
      background: #5a67d8;
    }

    .submit-button:disabled {
      background: #a0aec0;
      cursor: not-allowed;
    }

    .form-footer {
      margin-top: 2rem;
      padding-top: 1rem;
      border-top: 1px solid #e2e8f0;
      font-size: 0.75rem;
      color: #718096;
    }

    .selected-slot {
      background: #f0fff4;
      padding: 1rem;
      border-radius: 8px;
      border-left: 4px solid #48bb78;
      margin-bottom: 1.5rem;
    }

    .selected-slot p {
      margin: 0;
      color: #276749;
    }

    .no-slot {
      background: #ebf8ff;
      padding: 1rem;
      border-radius: 8px;
      border-left: 4px solid #4299e1;
      margin-bottom: 1.5rem;
    }

    .no-slot p {
      margin: 0;
      color: #2c5282;
    }
  </style>

  <div class="booking-form">
    <button class="accordion-header" id="accordionHeader">
      <h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        <span data-i18n="bookingForm.title"></span>
      </h2>
      <span class="accordion-toggle">▼</span>
    </button>

    <div class="accordion-content" id="accordionContent">
      <div class="form-content">
        <form id="bookingFormElement" novalidate>
          <div id="slotStatus" class="no-slot">
            <p data-i18n="bookingForm.pleaseSelectSlot"></p>
          </div>

          <div class="form-row">
      <div class="form-group">
        <label for="firstName" class="required" data-i18n="bookingForm.firstName"></label>
        <input type="text" id="firstName" name="firstName" required
               minlength="2" maxlength="50"
               pattern="^[A-Za-z\\s\\-']+$">
        <div class="error-message" data-i18n="validation.invalidFirstName"></div>
      </div>

      <div class="form-group">
        <label for="lastName" class="required" data-i18n="bookingForm.lastName"></label>
        <input type="text" id="lastName" name="lastName" required
               minlength="2" maxlength="50"
               pattern="^[A-Za-z\\s\\-']+$">
        <div class="error-message" data-i18n="validation.invalidLastName"></div>
      </div>
    </div>

    <div class="form-group">
      <label for="email" class="required" data-i18n="bookingForm.email"></label>
      <input type="email" id="email" name="email" required
             pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$">
      <div class="error-message" data-i18n="validation.invalidEmail"></div>
    </div>

    <div class="form-group">
      <label for="phone" class="required" data-i18n="bookingForm.phone"></label>
      <input type="tel" id="phone" name="phone" required
             pattern="^[\\+]?[0-9\\s\\-\\(\\)]{10,}$"
             placeholder="+1 (555) 123-4567">
      <div class="error-message" data-i18n="validation.invalidPhone"></div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="serviceType" class="required" data-i18n="bookingForm.serviceType"></label>
        <select id="serviceType" name="serviceType" required>
          <option value="" data-i18n="bookingForm.selectService"></option>
        </select>
        <div class="error-message" data-i18n="validation.selectService"></div>
      </div>

      <div class="form-group">
        <label for="manager" class="required" data-i18n="bookingForm.manager"></label>
        <select id="manager" name="manager" required>
          <option value="" data-i18n="bookingForm.selectManager"></option>
        </select>
        <div class="error-message" data-i18n="validation.selectManager"></div>
      </div>
    </div>

    <div class="form-group">
      <label for="duration" class="required" data-i18n="bookingForm.duration"></label>
      <div class="radio-group">
        <label class="radio-option">
          <input type="radio" name="duration" value="30" required> 30 <span data-i18n="bookingForm.durationMin"></span>
        </label>
        <label class="radio-option">
          <input type="radio" name="duration" value="60"> 60 <span data-i18n="bookingForm.durationMin"></span>
        </label>
        <label class="radio-option">
          <input type="radio" name="duration" value="90"> 90 <span data-i18n="bookingForm.durationMin"></span>
        </label>
        <label class="radio-option">
          <input type="radio" name="duration" value="120"> 120 <span data-i18n="bookingForm.durationMin"></span>
        </label>
      </div>
    </div>

    <div class="form-group">
      <label for="notes" data-i18n="bookingForm.notes"></label>
      <textarea id="notes" name="notes" rows="4"
                maxlength="500"
                data-i18n-placeholder="bookingForm.notesPlaceholder"></textarea>
      <div class="error-message" data-i18n="validation.maxCharacters"></div>
    </div>

    <button type="submit" class="submit-button" id="submitBtn" disabled>
      <span data-i18n="bookingForm.submit"></span>
    </button>

    <div class="form-footer">
      <p data-i18n="bookingForm.footer"></p>
    </div>
        </form>
      </div>
    </div>
  </div>
`;

export class BookingForm extends HTMLElement {
  constructor() {
    super();
    this.selectedSlot = null;
    this.validatedFields = new Set(); // Track fields that have been validated
    this.services = [];
    this.managers = [];
    this.unsubscribeLanguageChange = null;
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    this.render();
    await this.loadFormData();
    this.setupEventListeners();
    this.setupFormValidation();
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

    // Translate placeholders
    this.shadowRoot.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const key = element.getAttribute('data-i18n-placeholder');
      element.placeholder = translate(key);
    });

    // Update submit button text if it's in processing state
    const submitBtn = this.shadowRoot.getElementById('submitBtn');
    const currentText = submitBtn.querySelector('span').textContent;
    const processingText = translate('bookingForm.submitting');
    if (currentText === processingText || submitBtn.disabled) {
      // Keep it as is during processing
    }
  }

  render() {
    this.shadowRoot.innerHTML = BOOKING_FORM_TEMPLATE;
  }

  async loadFormData() {
    try {
      // Load services and managers from API
      const [servicesResult, managersResult] = await Promise.all([bookingApi.getServices(), bookingApi.getManagers()]);

      if (servicesResult.success) {
        this.services = servicesResult.data;
        this.populateServices();
      } else {
        notification.show(translate('notifications.loadServicesError'), 'error');
      }

      if (managersResult.success) {
        this.managers = managersResult.data;
        this.populateManagers();
      } else {
        notification.show(translate('notifications.loadManagersError'), 'error');
      }
    } catch (error) {
      console.error('Error loading form data:', error);
      notification.show(translate('notifications.loadFormDataError'), 'error');
    }
  }

  populateServices() {
    const serviceSelect = this.shadowRoot.getElementById('serviceType');

    this.services.forEach((service) => {
      const option = document.createElement('option');
      option.value = service.id;
      option.textContent = service.name;
      option.dataset.manager = service.managerId;
      option.dataset.duration = service.duration;
      serviceSelect.appendChild(option);
    });
  }

  populateManagers() {
    const managerSelect = this.shadowRoot.getElementById('manager');

    this.managers.forEach((manager) => {
      const option = document.createElement('option');
      option.value = manager.id;
      option.textContent = manager.name;
      option.dataset.services = manager.services.join(',');
      managerSelect.appendChild(option);
    });
  }

  setupEventListeners() {
    const form = this.shadowRoot.getElementById('bookingFormElement');
    const submitBtn = this.shadowRoot.getElementById('submitBtn');
    const accordionHeader = this.shadowRoot.getElementById('accordionHeader');
    const accordionContent = this.shadowRoot.getElementById('accordionContent');

    // Accordion header toggle
    accordionHeader.addEventListener('click', () => {
      accordionHeader.classList.toggle('active');
      accordionContent.classList.toggle('active');

      // Emit event when accordion is opened (to close slot picker)
      if (accordionHeader.classList.contains('active')) {
        this.dispatchEvent(
          new CustomEvent('step-2-opened', {
            bubbles: true,
          }),
        );
      }
    });

    // Listen for slot selection
    document.addEventListener('slot-selected', (e) => {
      this.selectedSlot = e.detail;
      this.updateSlotStatus();

      // Open the booking form accordion when slot is selected
      accordionHeader.classList.add('active');
      accordionContent.classList.add('active');
    });

    // Listen for step 1 opened event to close this accordion
    document.addEventListener('step-1-opened', () => {
      accordionHeader.classList.remove('active');
      accordionContent.classList.remove('active');
    });

    // Service and Manager field synchronization
    const serviceSelect = this.shadowRoot.getElementById('serviceType');
    const managerSelect = this.shadowRoot.getElementById('manager');
    const durationRadios = this.shadowRoot.querySelectorAll('input[name="duration"]');

    serviceSelect.addEventListener('change', (e) => {
      const selectedOption = e.target.selectedOptions[0];
      const managerId = selectedOption.dataset.manager;
      const duration = selectedOption.dataset.duration;

      if (managerId) {
        managerSelect.value = managerId;
        this.validatedFields.add(managerSelect);
        this.validateField(managerSelect);
      }

      if (duration) {
        this.updateDurationOptions(duration);
      }
    });

    managerSelect.addEventListener('change', (e) => {
      const selectedOption = e.target.selectedOptions[0];
      const services = selectedOption.dataset.services;

      if (services) {
        // Get the first service for this manager (primary service)
        const primaryService = services.split(',')[0];
        serviceSelect.value = primaryService;
        this.validatedFields.add(serviceSelect);
        this.validateField(serviceSelect);

        // Trigger duration update for this service
        const serviceOption = serviceSelect.selectedOptions[0];
        const duration = serviceOption.dataset.duration;
        if (duration) {
          this.updateDurationOptions(duration);
        }
      }
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!this.validateForm()) {
        notification.show(translate('notifications.formErrors'), 'error');
        return;
      }

      await this.submitBooking();
    });

    // Clear error and validate when user changes a field
    form.addEventListener('input', (e) => {
      // Mark field as validated so we show errors after user has interacted
      this.validatedFields.add(e.target);
      // Clear error immediately when user starts typing
      this.clearFieldError(e.target);
      this.updateSubmitButton();
    });

    form.addEventListener('change', (e) => {
      // Mark field as validated
      this.validatedFields.add(e.target);
      // Validate on change (e.g., for radio buttons, selects)
      this.validateField(e.target);
      this.updateSubmitButton();
    });

    // Validate field when user leaves it (only if they've already interacted with form)
    form.addEventListener(
      'blur',
      (e) => {
        if (e.target.tagName !== 'FORM' && this.validatedFields.size > 0) {
          this.validatedFields.add(e.target);
          this.validateField(e.target);
        }
      },
      true,
    );
  }

  setupFormValidation() {
    const form = this.shadowRoot.getElementById('bookingFormElement');

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('invalid', (e) => {
        e.preventDefault();
      });
    });
  }

  validateField(field) {
    const errorMessage = field.nextElementSibling;

    field.setCustomValidity('');

    // Custom validation logic
    if (field.id === 'phone') {
      const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
      if (!phoneRegex.test(field.value.trim())) {
        field.setCustomValidity('Please enter a valid phone number');
      }
    }

    if (field.id === 'firstName' || field.id === 'lastName') {
      const nameRegex = /^[A-Za-z\s\-']+$/;
      if (!nameRegex.test(field.value.trim())) {
        field.setCustomValidity('Name can only contain letters, spaces, hyphens, and apostrophes');
      }
    }

    // Only show validation errors if field has been touched/validated
    if (this.validatedFields.has(field)) {
      if (field.checkValidity()) {
        field.classList.remove('error');
        if (errorMessage) {
          errorMessage.classList.remove('show');
        }
      } else {
        field.classList.add('error');
        if (errorMessage) {
          errorMessage.classList.add('show');
          this.showCustomError(field);
        }
      }
    } else {
      // Reset to default style if not yet validated
      field.classList.remove('error');
      if (errorMessage) {
        errorMessage.classList.remove('show');
      }
    }

    return field.checkValidity();
  }

  clearFieldError(field) {
    const errorMessage = field.nextElementSibling;
    field.classList.remove('error');
    if (errorMessage) {
      errorMessage.classList.remove('show');
    }
  }

  showCustomError(field) {
    const errorMessage = field.nextElementSibling;

    if (!errorMessage) return;

    if (field.validity.valueMissing) {
      errorMessage.textContent = translate('validation.required');
    } else if (field.validity.typeMismatch) {
      if (field.type === 'email') {
        errorMessage.textContent = translate('validation.invalidEmail');
      }
    } else if (field.validity.patternMismatch) {
      if (field.id === 'phone') {
        errorMessage.textContent = translate('validation.invalidPhone');
      } else if (field.id === 'firstName' || field.id === 'lastName') {
        errorMessage.textContent = translate('validation.invalidName');
      }
    } else if (field.validity.tooShort) {
      errorMessage.textContent = translate('validation.minLength', { length: field.minLength });
    } else if (field.validity.tooLong) {
      errorMessage.textContent = translate('validation.maxLength', { length: field.maxLength });
    } else if (field.validity.customError) {
      errorMessage.textContent = field.validationMessage;
    }
  }

  validateForm() {
    const form = this.shadowRoot.getElementById('bookingFormElement');
    let isValid = true;

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      // Mark all fields as validated when form is submitted
      this.validatedFields.add(field);
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    return isValid;
  }

  updateSlotStatus() {
    const slotStatus = this.shadowRoot.getElementById('slotStatus');

    if (this.selectedSlot) {
      slotStatus.className = 'selected-slot';
      slotStatus.innerHTML = `
        <p><strong>${translate('bookingForm.selectedSlot')}</strong> ${this.selectedSlot.date} at ${this.selectedSlot.time}</p>
      `;
    } else {
      slotStatus.className = 'no-slot';
      slotStatus.innerHTML = `<p>${translate('bookingForm.pleaseSelectSlot')}</p>`;
    }

    this.updateSubmitButton();
  }

  updateSubmitButton() {
    const submitBtn = this.shadowRoot.getElementById('submitBtn');
    const form = this.shadowRoot.getElementById('bookingFormElement');

    if (this.selectedSlot && form.checkValidity()) {
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
  }

  getFormData() {
    const form = this.shadowRoot.getElementById('bookingFormElement');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    return {
      ...data,
      slot: this.selectedSlot,
      bookingDate: new Date().toISOString(),
    };
  }

  async submitBooking() {
    try {
      const submitBtn = this.shadowRoot.getElementById('submitBtn');
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = translate('bookingForm.submitting');

      const bookingData = this.getFormData();
      const result = await bookingApi.submitBooking(bookingData);

      if (!result.success) {
        throw new Error(result.error);
      }

      notification.show(translate('notifications.bookingSuccess'), 'success');
      this.resetForm();
    } catch (error) {
      console.error('Booking error:', error);
      notification.show(translate('notifications.bookingError'), 'error');
    } finally {
      const submitBtn = this.shadowRoot.getElementById('submitBtn');
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = translate('bookingForm.submit');
    }
  }

  updateDurationOptions(correctDuration) {
    const durationRadios = this.shadowRoot.querySelectorAll('input[name="duration"]');

    durationRadios.forEach((radio) => {
      if (radio.value === correctDuration) {
        radio.checked = true;
        radio.disabled = false;
        this.validatedFields.add(radio);
      } else {
        radio.checked = false;
        radio.disabled = true;
      }
    });

    this.updateSubmitButton();
  }

  resetForm() {
    const form = this.shadowRoot.getElementById('bookingFormElement');
    form.reset();
    this.selectedSlot = null;
    this.validatedFields.clear(); // Clear validation tracking
    this.updateSlotStatus();

    // Re-enable all duration options on reset
    const durationRadios = this.shadowRoot.querySelectorAll('input[name="duration"]');
    durationRadios.forEach((radio) => {
      radio.disabled = false;
    });

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.classList.remove('error');
      const errorMsg = field.nextElementSibling;
      if (errorMsg) {
        errorMsg.classList.remove('show');
      }
    });
  }
}

customElements.define('booking-form', BookingForm);
