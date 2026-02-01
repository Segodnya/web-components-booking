/**
 * useFormValidation Hook
 * Handles form validation logic
 */
import { useState, useCallback } from 'preact/hooks';
import { translate } from '../i18n.js';

const validators = {
  firstName: (value) => {
    if (!value) return translate('validation.required');
    if (!/^[A-Za-z\s\-']+$/.test(value) || value.length < 2 || value.length > 50) {
      return translate('validation.invalidFirstName');
    }
    return '';
  },
  lastName: (value) => {
    if (!value) return translate('validation.required');
    if (!/^[A-Za-z\s\-']+$/.test(value) || value.length < 2 || value.length > 50) {
      return translate('validation.invalidLastName');
    }
    return '';
  },
  email: (value) => {
    if (!value) return translate('validation.required');
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value)) {
      return translate('validation.invalidEmail');
    }
    return '';
  },
  phone: (value) => {
    if (!value) return translate('validation.required');
    if (!/^[\+]?[0-9\s\-\(\)]{10,}$/.test(value)) {
      return translate('validation.invalidPhone');
    }
    return '';
  },
  serviceType: (value) => {
    if (!value) return translate('validation.selectService');
    return '';
  },
  manager: (value) => {
    if (!value) return translate('validation.selectManager');
    return '';
  },
  notes: (value) => {
    if (value && value.length > 500) {
      return translate('validation.maxCharacters');
    }
    return '';
  },
};

export function useFormValidation(initialValues = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = useCallback((fieldName, value) => {
    const validator = validators[fieldName];
    return validator ? validator(value) : '';
  }, []);

  const validateAll = useCallback(() => {
    const newErrors = {};
    Object.keys(values).forEach((key) => {
      const error = validate(key, values[key]);
      if (error) {
        newErrors[key] = error;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [values, validate]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validate(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  }, [touched, validate]);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validate(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  }, [validate]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    setValues,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    reset,
  };
}
