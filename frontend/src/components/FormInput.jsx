/**
 * FormInput — labeled text/email/number/select/textarea input.
 * Props: label, name, type ("text"|"email"|"number"|"password"|"select"|"textarea"),
 *        value, onChange, error, placeholder, required, options ([{value,label}]), rows
 */
export default function FormInput({
  label, name, type = 'text', value, onChange, error,
  placeholder, required = false, options = [], rows = 3, className = '',
}) {
  const baseClass = [
    'w-full px-4 py-2 rounded-lg border text-sm text-gray-800',
    'focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-[#1976D2]',
    'transition-colors placeholder:text-gray-400',
    error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300',
  ].join(' ');

  const renderInput = () => {
    if (type === 'select') {
      return (
        <select name={name} value={value} onChange={onChange} required={required} className={baseClass}>
          <option value="">{placeholder ?? 'Select…'}</option>
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      );
    }
    if (type === 'textarea') {
      return (
        <textarea
          name={name} value={value} onChange={onChange} required={required}
          placeholder={placeholder} rows={rows} className={`${baseClass} resize-none`}
        />
      );
    }
    return (
      <input
        type={type} name={name} value={value} onChange={onChange}
        required={required} placeholder={placeholder} className={baseClass}
      />
    );
  };

  return (
    <div className={`flex flex-col gap-1 ${className}`} style={{ fontFamily: 'Inter, Roboto, sans-serif' }}>
      {label && (
        <label htmlFor={name} className="text-xs font-semibold text-gray-600">
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      {renderInput()}
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  );
}
