export default function Pagination({ page, totalPages, onChange }) {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  function arrowClass(disabled) {
    const base = 'p-3 rounded-xl border transition-all duration-300 ';
    if (disabled) return base + 'bg-[#0a0a0a] border-[#262626] text-neutral-600 cursor-not-allowed';
    return base + 'bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a]';
  }

  function numberClass(number) {
    const base = 'min-w-[44px] h-11 rounded-xl text-sm font-medium transition-all duration-300 ';
    if (number === page) return base + 'bg-gradient-to-r from-orange-500 to-orange-600 text-white';
    return base + 'bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white';
  }

  return (
    <>
      <div className="flex justify-center items-center gap-2 mt-12">
        <button disabled={page === 1} onClick={() => onChange(page - 1)} className={arrowClass(page === 1)}>
          <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex items-center gap-1">
          {pages.map((number) => (
            <button key={number} onClick={() => onChange(number)} className={numberClass(number)}>
              {number}
            </button>
          ))}
        </div>
        <button
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          className={arrowClass(page === totalPages)}
        >
          <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <p className="text-center text-neutral-500 mt-4 text-sm">
        صفحة {page} من {totalPages}
      </p>
    </>
  );
}
