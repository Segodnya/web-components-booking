/**
 * Booking Form Component
 * Handles booking form submission and validation with TanStack Query
 */
import { useEffect } from 'preact/hooks';
import { useFormValidation } from '../hooks/useFormValidation.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { useServices } from '../hooks/useServices.js';
import { useManagers } from '../hooks/useManagers.js';
import { useBooking } from '../hooks/useBooking.js';
import { Accordion } from './Accordion.jsx';
import { FormField } from './FormField.jsx';
import { useState } from 'preact/hooks';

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
  const [filteredManagers, setFilteredManagers] = useState([]);
  const { translate } = useLanguage();
  const { services, loading: loadingServices, error: servicesError } = useServices();
  const { managers, error: managersError } = useManagers();
  const { submitBooking, isSubmitting, error: bookingError, reset: resetBooking } = useBooking();

  const { register, handleSubmit, errors, watch, getValues, setValue, reset, validationRules } = useFormValidation(initialValues);

  const watchedServiceType = watch('serviceType');

  // Handle services and managers errors
  useEffect(() => {
    if (servicesError) {
      onError(translate('notifications.loadServicesError'));
    }
  }, [servicesError, onError, translate]);

  useEffect(() => {
    if (managersError) {
      onError(translate('notifications.loadManagersError'));
    }
  }, [managersError, onError, translate]);

  // Update duration when service changes
  useEffect(() => {
    if (watchedServiceType) {
      const service = services.find((s) => s.id === watchedServiceType);
      if (service) {
        setValue('duration', service.duration);
        setValue('manager', ''); // Reset manager when service changes
        // Filter managers for this service
        const compatible = managers.filter((m) => m.services.includes(watchedServiceType));
        setFilteredManagers(compatible);
      }
    }
  }, [watchedServiceType, services, managers, setValue]);

  const onSubmit = (data) => {
    if (!selectedSlot) {
      onError(translate('bookingForm.pleaseSelectSlot'));
      return;
    }

    submitBooking(
      {
        ...data,
        slotId: selectedSlot.id,
        date: selectedSlot.date,
        time: selectedSlot.time,
      },
      {
        onSuccess: () => {
          onBookingSuccess(translate('notifications.bookingSuccess'));
          reset();
          resetBooking();
        },
        onError: (error) => {
          onError(error.message || translate('notifications.bookingError'));
        },
      },
    );
  };

  return (
    <Accordion title={translate('bookingForm.title')} icon={USER_ICON} defaultOpen={false}>
      {selectedSlot ? (
        <div class="selected-slot">
          <p>
            <strong>{translate('bookingForm.selectedSlot')}</strong> {selectedSlot.time}
          </p>
        </div>
      ) : (
        <div class="no-slot">
          <p>{translate('bookingForm.pleaseSelectSlot')}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div class="form-row">
          <FormField
            label={translate('bookingForm.firstName')}
            name="firstName"
            type="text"
            registration={register('firstName', validationRules.firstName)}
            error={errors.firstName?.message}
            required={true}
            minLength={2}
            maxLength={50}
            pattern="^[A-Za-z\s\-']+$"
          />

          <FormField
            label={translate('bookingForm.lastName')}
            name="lastName"
            type="text"
            registration={register('lastName', validationRules.lastName)}
            error={errors.lastName?.message}
            required={true}
            minLength={2}
            maxLength={50}
            pattern="^[A-Za-z\s\-']+$"
          />
        </div>

        <FormField
          label={translate('bookingForm.email')}
          name="email"
          type="email"
          registration={register('email', validationRules.email)}
          error={errors.email?.message}
          required={true}
          pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
        />

        <FormField
          label={translate('bookingForm.phone')}
          name="phone"
          type="tel"
          registration={register('phone', validationRules.phone)}
          error={errors.phone?.message}
          required={true}
          placeholder="+1 (555) 123-4567"
          pattern="^[\+]?[0-9\s\-\(\)]{10,}$"
        />

        <div class="form-row">
          <FormField
            label={translate('bookingForm.serviceType')}
            name="serviceType"
            type="select"
            registration={register('serviceType', validationRules.serviceType)}
            error={errors.serviceType?.message}
            required={true}
            placeholder={translate('bookingForm.selectService')}
            options={services}
            disabled={loadingServices}
          />

          <FormField
            label={translate('bookingForm.manager')}
            name="manager"
            type="select"
            registration={register('manager', validationRules.manager)}
            error={errors.manager?.message}
            required={true}
            placeholder={translate('bookingForm.selectManager')}
            options={filteredManagers}
            disabled={!watchedServiceType || loadingServices}
          />
        </div>

        <FormField
          label={translate('bookingForm.duration')}
          name="duration"
          type="text"
          registration={register('duration')}
          value={watch('duration') ? `${watch('duration')} ${translate('bookingForm.durationMin')}` : ''}
          disabled={true}
        />

        <FormField
          label={translate('bookingForm.notes')}
          name="notes"
          type="textarea"
          registration={register('notes', validationRules.notes)}
          error={errors.notes?.message}
          placeholder={translate('bookingForm.notesPlaceholder')}
          maxLength={500}
        />

        <button type="submit" class="submit-button" disabled={isSubmitting || !selectedSlot || loadingServices}>
          {isSubmitting ? translate('bookingForm.submitting') : translate('bookingForm.submit')}
        </button>

        <div class="form-footer">{translate('bookingForm.footer')}</div>
      </form>
    </Accordion>
  );
}
