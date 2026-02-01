/**
 * Form Field Component
 * Reusable form input with validation feedback
 */
export function FormField({
  label,
  name,
  type = 'text',
  error,
  required,
  placeholder,
  pattern,
  minLength,
  maxLength,
  options,
  disabled,
  registration,
  value, // For display-only fields
}) {
  const showError = !!error;
  const isSelect = type === 'select';
  const isTextarea = type === 'textarea';
  const isDisplayOnly = disabled && !registration;

  const baseProps = {
    name,
    disabled,
    class: showError ? 'error' : '',
    ...registration,
  };

  let input;
  if (isSelect) {
    input = (
      <select {...baseProps}>
        <option value="">{placeholder || label}</option>
        {options?.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.name}
          </option>
        ))}
      </select>
    );
  } else if (isTextarea) {
    input = <textarea {...baseProps} placeholder={placeholder} maxLength={maxLength} />;
  } else if (isDisplayOnly) {
    // Display-only field (e.g., calculated duration)
    input = <input {...baseProps} type="text" value={value} readOnly />;
  } else {
    input = <input {...baseProps} type={type} placeholder={placeholder} pattern={pattern} minLength={minLength} maxLength={maxLength} />;
  }

  return (
    <div class="form-group">
      <label for={name} class={required ? 'required' : ''}>
        {label}
      </label>
      {input}
      {showError && <div class="error-message show">{error}</div>}
    </div>
  );
}
