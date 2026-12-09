/** Four-square mark: city, road, field, cloister. Original geometry, not a publisher logo. */
export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="15" height="15" fill="var(--color-clay)" />
      <rect x="17" width="15" height="15" fill="var(--color-gold)" />
      <path d="M17 8h15M24.5 0v15" stroke="var(--color-ink)" strokeWidth="1.4" />
      <rect y="17" width="15" height="15" fill="var(--color-moss)" />
      <rect x="17" y="17" width="15" height="15" fill="var(--color-parchment)" />
      <rect x="21" y="21" width="7" height="7" fill="none" stroke="var(--color-ink)" strokeWidth="1.4" />
    </svg>
  );
}
