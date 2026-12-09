export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="15" height="15" fill="var(--color-signal)" />
      <rect x="17" width="15" height="15" fill="var(--color-foam)" />
      <path d="M17 8h15M24.5 0v15" stroke="var(--color-night)" strokeWidth="1.4" />
      <rect y="17" width="15" height="15" fill="#1f6f78" />
      <rect x="17" y="17" width="15" height="15" fill="var(--color-deep)" />
      <rect x="21" y="21" width="7" height="7" fill="none" stroke="var(--color-signal)" strokeWidth="1.4" />
    </svg>
  );
}
