/**
 * Pagination — page controls.
 * Props: currentPage (1-based), totalPages, onPageChange (fn)
 */
export default function Pagination({ currentPage = 1, totalPages = 1, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  const btnBase = 'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors';
  const active  = 'bg-[#1976D2] text-white shadow-sm';
  const inactive = 'bg-white text-gray-600 hover:bg-[#1976D2]/10 border border-gray-200';
  const arrow   = 'px-3 h-8 rounded-full flex items-center justify-center text-sm font-medium border border-gray-200 transition-colors';

  return (
    <div className="flex items-center justify-center gap-2" style={{ fontFamily: 'Inter, Roboto, sans-serif' }}>
      <button
        onClick={() => onPageChange?.(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${arrow} ${currentPage === 1 ? 'opacity-40 cursor-not-allowed text-gray-400' : 'hover:bg-[#1976D2]/10 text-gray-600'}`}
      >
        ‹ Prev
      </button>
      {pages.map(p => (
        <button
          key={p}
          onClick={() => onPageChange?.(p)}
          className={`${btnBase} ${p === currentPage ? active : inactive}`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange?.(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${arrow} ${currentPage === totalPages ? 'opacity-40 cursor-not-allowed text-gray-400' : 'hover:bg-[#1976D2]/10 text-gray-600'}`}
      >
        Next ›
      </button>
    </div>
  );
}
