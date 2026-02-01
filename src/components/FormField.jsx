/**
 * Form Field Component
 * Reusable form input with validation feedback
 */
export function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  touched,
  required,
  onChange,
  onBlur,
  placeholder,
  pattern,
  minLength,
  maxLength,
  options,
  disabled,
}) {
  const showError = touched && error;
  const isSelect = type === 'select';
  const isTextarea = type === 'textarea';

  const baseProps = {
    name,
    value,
    onChange,
    onBlur,
    disabled,
    class: showError ? 'error' : '',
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
    input = (
      <textarea
        {...baseProps}
        placeholder={placeholder}
        maxLength={maxLength}
      />
    );
  } else {
    input = (
      <input
        {...baseProps}
        type={type}
        placeholder={placeholder}
        pattern={pattern}
        minLength={minLength}
        maxLength={maxLength}
      />
    );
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
