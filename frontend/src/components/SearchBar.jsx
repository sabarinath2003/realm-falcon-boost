/**
 * SearchBar — controlled text input with magnifier icon and clear button.
 * Props: value, onChange, placeholder, onClear, className
 */
export default function SearchBar({ value, onChange, placeholder = 'Search…', onClear, className = '' }) {
  return (
    <div
      className={[
        'flex items-center gap-2 px-3 py-2 rounded-full border border-gray-200 bg-white',
        'focus-within:ring-2 focus-within:ring-[#1976D2] focus-within:border-[#1976D2]',
        'transition-colors shadow-sm',
        className,
      ].join(' ')}
      style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
    >
      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-400 min-w-0"
      />
      {value && (
        <button
          onClick={onClear}
          className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
