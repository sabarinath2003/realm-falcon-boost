/**
 * StatusChip — pill-shaped status badge.
 * Props: status ("active"|"inactive"|"pending"|"paid"|"unpaid"|"occupied"|"vacant"|string),
 *        label (override text), className
 */
const presets = {
  active:    { bg: 'bg-green-100',  text: 'text-green-800',  dot: 'bg-green-500',  label: 'Active' },
  inactive:  { bg: 'bg-gray-100',   text: 'text-gray-600',   dot: 'bg-gray-400',   label: 'Inactive' },
  pending:   { bg: 'bg-amber-100',  text: 'text-amber-800',  dot: 'bg-amber-500',  label: 'Pending' },
  paid:      { bg: 'bg-green-100',  text: 'text-green-800',  dot: 'bg-green-500',  label: 'Paid' },
  unpaid:    { bg: 'bg-red-100',    text: 'text-red-700',    dot: 'bg-red-500',    label: 'Unpaid' },
  occupied:  { bg: 'bg-blue-100',   text: 'text-blue-800',   dot: 'bg-blue-500',   label: 'Occupied' },
  vacant:    { bg: 'bg-gray-100',   text: 'text-gray-600',   dot: 'bg-gray-400',   label: 'Vacant' },
  overdue:   { bg: 'bg-red-100',    text: 'text-red-700',    dot: 'bg-red-500',    label: 'Overdue' },
  partial:   { bg: 'bg-amber-100',  text: 'text-amber-800',  dot: 'bg-amber-500',  label: 'Partial' },
};

const fallback = { bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-400' };

export default function StatusChip({ status = '', label, className = '' }) {
  const key = status.toLowerCase();
  const cfg = presets[key] ?? fallback;
  const display = label ?? cfg.label ?? status;

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium',
        cfg.bg, cfg.text, className,
      ].join(' ')}
      style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {display}
    </span>
  );
}
