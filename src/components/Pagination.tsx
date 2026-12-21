import { useNavigate, useSearchParams } from 'react-router';

export function Pagination({ page, total }: { page: number; total: number }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  function goToPage(number: number) {
    const next = new URLSearchParams(params);
    next.set('page', String(number));
    navigate({ pathname: '/', search: next.toString() });
  }

  const pages = Array.from({ length: total }, (_, i) => i + 1);
  const center = Math.max(2, Math.min(page, total - 1));
  const visible = pages.filter((n) => n === 1 || n === total || Math.abs(center - n) <= 1);

  return (
    <nav className="pagination" aria-label="Character pages">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => goToPage(page - 1)}
      >
        ‹
      </button>
      {visible.map((number, index) => (
        <span key={number}>
          {number - (visible[index - 1] ?? 0) > 1 && <span aria-hidden="true">…</span>}
          <button
            type="button"
            aria-label={`Page ${number}`}
            aria-current={page === number ? 'page' : undefined}
            disabled={page === number}
            onClick={() => goToPage(number)}
          >
            {number}
          </button>
        </span>
      ))}
      <button
        type="button"
        aria-label="Next page"
        disabled={page === total}
        onClick={() => goToPage(page + 1)}
      >
        ›
      </button>
    </nav>
  );
}
