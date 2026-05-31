/**
 * Table — responsive data table with sortable columns.
 * Props: columns [{key, label, sortable, render}], rows (array of objects),
 *        onRowClick (fn), emptyMessage (str)
 */
import { useState } from 'react';

export default function Table({ columns = [], rows = [], onRowClick, emptyMessage = 'No data available.' }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const sorted = [...rows].sort((a, b) => {
    if (!sortKey) return 0;
    const av = a[sortKey] ?? ''; const bv = b[sortKey] ?? '';
    return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
  });

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-100" style={{ fontFamily: 'Inter, Roboto, sans-serif' }}>
      <table className="min-w-full divide-y divide-gray-100 text-sm">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
                className={[
                  'px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide select-none',
                  col.sortable ? 'cursor-pointer hover:text-[#1976D2] transition-colors' : '',
                ].join(' ')}
              >
                {col.label}
                {col.sortable && sortKey === col.key && (
                  <span className="ml-1 text-[#1976D2]">{sortDir === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-400">{emptyMessage}</td>
            </tr>
          ) : sorted.map((row, i) => (
            <tr
              key={row.id ?? i}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={[
                'transition-colors',
                onRowClick ? 'cursor-pointer hover:bg-[#1976D2]/5' : '',
              ].join(' ')}
            >
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3 text-gray-700 whitespace-nowrap">
                  {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
