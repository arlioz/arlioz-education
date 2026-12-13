/** « education » next to the arlioz wordmark (header, footer): green, the colour of passing on. */
export function EduBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`label-mono-sm rounded-pill bg-green/14 px-2 py-1 leading-none text-green-light ${className}`}
    >
      education
    </span>
  );
}
