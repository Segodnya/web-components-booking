/**
 * useFormValidation Hook
 * Handles form validation logic with react-hook-form
 */
import { useForm } from 'react-hook-form';
import { translate } from '../i18n.js';

const validationRules = {
  firstName: {
    required: translate('validation.required'),
    validate: (value) => {
      if (!/^[A-Za-z\s\-']+$/.test(value) || value.length < 2 || value.length > 50) {
        return translate('validation.invalidFirstName');
      }
      return true;
    },
  },
  lastName: {
    required: translate('validation.required'),
    validate: (value) => {
      if (!/^[A-Za-z\s\-']+$/.test(value) || value.length < 2 || value.length > 50) {
        return translate('validation.invalidLastName');
      }
      return true;
    },
  },
  email: {
    required: translate('validation.required'),
    validate: (value) => {
      if (!/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i.test(value)) {
        return translate('validation.invalidEmail');
      }
      return true;
    },
  },
  phone: {
    required: translate('validation.required'),
    validate: (value) => {
      if (!/^[\+]?[0-9\s\-\(\)]{10,}$/.test(value)) {
        return translate('validation.invalidPhone');
      }
      return true;
    },
  },
  serviceType: {
    required: translate('validation.selectService'),
  },
  manager: {
    required: translate('validation.selectManager'),
  },
  notes: {
    validate: (value) => {
      if (value && value.length > 500) {
        return translate('validation.maxCharacters');
      }
      return true;
    },
  },
};

export function useFormValidation(initialValues = {}) {
  const {
    register,
    handleSubmit: handleSubmitRhf,
    formState: { errors, isSubmitting },
    reset,
    watch,
    getValues,
    setValue,
  } = useForm({
    mode: 'onBlur',
    defaultValues: initialValues,
  });

  return {
    register,
    handleSubmit: handleSubmitRhf,
    errors,
    isSubmitting,
    reset,
    watch,
    getValues,
    setValue,
    validationRules,
  };
}
