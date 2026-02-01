/**
 * Booking Form Component
 * Handles booking form submission and validation
 */
import { useState, useEffect } from 'preact/hooks';
import { useFormValidation } from '../hooks/useFormValidation.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { bookingApi } from '../services/bookingApi.js';
import { Accordion } from './Accordion.jsx';
import { FormField } from './FormField.jsx';

const USER_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;

const initialValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  serviceType: '',
  manager: '',
  duration: '',
  notes: '',
};

export function BookingForm({ selectedSlot, onBookingSuccess, onError }) {
  const [services, setServices] = useState([]);
  const [managers, setManagers] = useState([]);
  const [filteredManagers, setFilteredManagers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);
  const { translate } = useLanguage(); // Subscribe to language changes

  const form = useFormValidation(initialValues);

  // Load services and managers on mount
  useEffect(() => {
    loadFormData();
  }, []);

  // Update duration when service changes
  useEffect(() => {
    if (form.values.serviceType) {
      const service = services.find((s) => s.id === form.values.serviceType);
      if (service) {
        form.setValues((prev) => ({
          ...prev,
          duration: service.duration,
          manager: '', // Reset manager when service changes
        }));
        // Filter managers for this service
        const compatible = managers.filter((m) =>
          m.services.includes(form.values.serviceType)
        );
        setFilteredManagers(compatible);
      }
    }
  }, [form.values.serviceType]);

  const loadFormData = async () => {
    setLoadingServices(true);
    try {
      const servicesResult = await bookingApi.getServices();
      const managersResult = await bookingApi.getManagers();

      if (servicesResult.success) {
        setServices(servicesResult.data);
      } else {
        onError(translate('notifications.loadServicesError'));
      }

      if (managersResult.success) {
        setManagers(managersResult.data);
      } else {
        onError(translate('notifications.loadManagersError'));
      }
    } catch (error) {
      onError(translate('notifications.loadFormDataError'));
    } finally {
      setLoadingServices(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedSlot) {
      onError(translate('bookingForm.pleaseSelectSlot'));
      return;
    }

    if (!form.validateAll()) {
      onError(translate('notifications.formErrors'));
      return;
    }

    setSubmitting(true);
    try {
      const result = await bookingApi.submitBooking({
        ...form.values,
        slotId: selectedSlot.id,
        date: selectedSlot.date,
        time: selectedSlot.time,
      });

      if (result.success) {
        onBookingSuccess(translate('notifications.bookingSuccess'));
        form.reset();
      } else {
        onError(result.error || translate('notifications.bookingError'));
      }
    } catch (error) {
      onError(translate('notifications.bookingError'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Accordion
      title={translate('bookingForm.title')}
      icon={USER_ICON}
      defaultOpen={false}
    >
      {selectedSlot ? (
        <div class="selected-slot">
          <p>
            <strong>{translate('bookingForm.selectedSlot')}</strong>{' '}
            {selectedSlot.time}
          </p>
        </div>
      ) : (
        <div class="no-slot">
          <p>{translate('bookingForm.pleaseSelectSlot')}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div class="form-row">
          <FormField
            label={translate('bookingForm.firstName')}
            name="firstName"
            type="text"
            value={form.values.firstName}
            error={form.errors.firstName}
            touched={form.touched.firstName}
            required={true}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            minLength={2}
            maxLength={50}
            pattern="^[A-Za-z\s\-']+$"
          />

          <FormField
            label={translate('bookingForm.lastName')}
            name="lastName"
            type="text"
            value={form.values.lastName}
            error={form.errors.lastName}
            touched={form.touched.lastName}
            required={true}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            minLength={2}
            maxLength={50}
            pattern="^[A-Za-z\s\-']+$"
          />
        </div>

        <FormField
          label={translate('bookingForm.email')}
          name="email"
          type="email"
          value={form.values.email}
          error={form.errors.email}
          touched={form.touched.email}
          required={true}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
        />

        <FormField
          label={translate('bookingForm.phone')}
          name="phone"
          type="tel"
          value={form.values.phone}
          error={form.errors.phone}
          touched={form.touched.phone}
          required={true}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="+1 (555) 123-4567"
          pattern="^[\+]?[0-9\s\-\(\)]{10,}$"
        />

        <div class="form-row">
          <FormField
            label={translate('bookingForm.serviceType')}
            name="serviceType"
            type="select"
            value={form.values.serviceType}
            error={form.errors.serviceType}
            touched={form.touched.serviceType}
            required={true}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            placeholder={translate('bookingForm.selectService')}
            options={services}
            disabled={loadingServices}
          />

          <FormField
            label={translate('bookingForm.manager')}
            name="manager"
            type="select"
            value={form.values.manager}
            error={form.errors.manager}
            touched={form.touched.manager}
            required={true}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            placeholder={translate('bookingForm.selectManager')}
            options={filteredManagers}
            disabled={!form.values.serviceType || loadingServices}
          />
        </div>

        <FormField
          label={translate('bookingForm.duration')}
          name="duration"
          type="text"
          value={form.values.duration ? `${form.values.duration} ${translate('bookingForm.durationMin')}` : ''}
          disabled={true}
        />

        <FormField
          label={translate('bookingForm.notes')}
          name="notes"
          type="textarea"
          value={form.values.notes}
          error={form.errors.notes}
          touched={form.touched.notes}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder={translate('bookingForm.notesPlaceholder')}
          maxLength={500}
        />

        <button
          type="submit"
          class="submit-button"
          disabled={submitting || !selectedSlot || loadingServices}
        >
          {submitting
            ? translate('bookingForm.submitting')
            : translate('bookingForm.submit')}
        </button>

        <div class="form-footer">
          {translate('bookingForm.footer')}
        </div>
      </form>
    </Accordion>
  );
}
