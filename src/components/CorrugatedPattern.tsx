// Signature motif: a repeating corrugated-sheet wave pattern, echoing the
// galvanized steel sheets the shop actually sells. Used as a quiet textured
// backdrop rather than a generic gradient blob.
export default function CorrugatedPattern({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="corrugated" width="40" height="120" patternUnits="userSpaceOnUse">
          <path
            d="M0 60 Q10 20 20 60 T40 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="400" height="120" fill="url(#corrugated)" />
    </svg>
  )
}
