const icons = {
  moon: 'M21 13.5A9.2 9.2 0 0 1 10.5 3 9.1 9.1 0 1 0 21 13.5Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20',
  bag: 'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
  cart: 'M2 3h3l3 13h11l3-9H6m4 13a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm10 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  remove: 'M3 6h18m-12 0V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7',
  close: 'M6 6l12 12M18 6 6 18',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  shirt: 'M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0Z',
  dress: 'M9 3 7 8l2 3-5 10h16l-5-10 2-3-2-5m-6 0c0 4 6 4 6 0m-6 8h6',
  gem: 'M6 4h12l4 6-10 11L2 10l4-6Zm-4 6h20M10 4l-2 6 4 11 4-11-2-6',
  monitor: 'M2 4h20v13H2zM12 17v4m-5 0h10',
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}
