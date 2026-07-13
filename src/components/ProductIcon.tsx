import type { IconKey } from '../data/products'

// Simple, consistent line-art illustrations standing in for product photos.
// Keeps the catalog visually cohesive without depending on external images.
const ICONS: Record<IconKey, JSX.Element> = {
  cement: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M20 26h32l4 40H16l4-40Z" />
      <path d="M20 26h32M28 26v-6h16v6" />
      <path d="M22 40h28M22 50h28" strokeWidth="2" />
    </g>
  ),
  pipe: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M14 34h36" />
      <ellipse cx="50" cy="34" rx="6" ry="10" />
      <ellipse cx="14" cy="34" rx="6" ry="10" fill="none" />
      <path d="M14 44v10M14 54h14" />
    </g>
  ),
  sheet: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M14 26 Q22 16 30 26 T46 26 T62 26" />
      <path d="M14 40 Q22 30 30 40 T46 40 T62 40" />
      <path d="M14 54 Q22 44 30 54 T46 54 T62 54" />
    </g>
  ),
  tap: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 30h20a8 8 0 0 1 8 8v4" />
      <circle cx="20" cy="30" r="6" />
      <path d="M48 42v6M42 54h12" />
    </g>
  ),
  fastener: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M24 20 32 12 40 20v10l-8 6-8-6V20Z" />
      <path d="M32 36v26" strokeLinecap="round" />
      <path d="M26 44h12M27 50h10M28 56h8" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  tool: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 16a10 10 0 0 0-13 13L14 42l6 6 13-13a10 10 0 0 0 13-13l-7 7-6-6 7-7Z" />
    </g>
  ),
  lock: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <rect x="18" y="32" width="28" height="22" rx="3" />
      <path d="M24 32v-8a8 8 0 0 1 16 0v8" />
      <circle cx="32" cy="42" r="3" fill="currentColor" stroke="none" />
    </g>
  ),
  paint: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 20h20v10l4 6v20a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V36l4-6V20Z" />
      <path d="M22 20h20M18 36h28" />
    </g>
  ),
  wire: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M14 24c8 0 8 8 16 8s8-8 16-8 8 8 16 8" />
      <path d="M14 40c8 0 8 8 16 8s8-8 16-8 8 8 16 8" />
    </g>
  ),
}

export default function ProductIcon({ icon }: { icon: IconKey }) {
  return (
    <svg viewBox="0 0 64 64" className="product-icon" aria-hidden="true">
      {ICONS[icon]}
    </svg>
  )
}
