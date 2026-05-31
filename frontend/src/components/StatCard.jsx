/**
 * StatCard — metric display card with icon, value, label, and optional trend.
 * Props: label, value, icon (node), trend ("+5%" etc.), trendUp (bool), color ("blue"|"green"|"amber"|"red")
 */
const colorMap = {
  blue:  { icon: 'bg-[#1976D2]/10 text-[#1976D2]', accent: 'text-[#1976D2]' },
  green: { icon: 'bg-[#4CAF50]/10 text-[#4CAF50]', accent: 'text-[#4CAF50]' },
  amber: { icon: 'bg-[#FAB005]/10 text-[#FAB005]', accent: 'text-[#FAB005]' },
  red:   { icon: 'bg-red-100 text-red-600',         accent: 'text-red-600' },
};

export default function StatCard({ label, value, icon, trend, trendUp, color = 'blue', className = '' }) {
  const cfg = colorMap[color] ?? colorMap.blue;

  return (
    <div
      className={[
        'bg-white rounded-lg border border-gray-100',
        'shadow-[0_4px_16px_rgb(0_0_0_/_9%)]',
        'px-6 py-5 flex items-center gap-4',
        className,
      ].join(' ')}
      style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
    >
      {icon && (
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl ${cfg.icon}`}>
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-gray-500 truncate">{label}</p>
        <p className={`text-2xl font-bold mt-0.5 ${cfg.accent}`}>{value}</p>
        {trend !== undefined && (
          <p className={`text-xs font-medium mt-1 ${trendUp ? 'text-[#4CAF50]' : 'text-red-500'}`}>
            {trendUp ? '▲' : '▼'} {trend}
          </p>
        )}
      </div>
    </div>
  );
}
