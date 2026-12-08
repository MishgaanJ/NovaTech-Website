/** Labelled input / textarea / select with inline error message. */
export default function FormField({ id, label, as = 'input', error, required, options, ...rest }) {
  const errorId = `${id}-error`;
  const common = {
    id,
    name: id,
    className: `field__control ${error ? 'has-error' : ''}`,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    required,
    ...rest,
  };

  let control;
  if (as === 'textarea') {
    control = <textarea rows={5} {...common} />;
  } else if (as === 'select') {
    control = (
      <select {...common}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
    );
  } else {
    control = <input {...common} />;
  }

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
        {required ? <span aria-hidden="true"> *</span> : <span className="field__optional"> (optional)</span>}
      </label>
      {control}
      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
