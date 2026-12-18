// Inline stroke icons from the design. All decorative (aria-hidden).

interface IconProps {
  size?: number
  className?: string
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function ArrowRight({ size = 16, className }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" strokeWidth="1.8" className={className} {...stroke}><path d="M3 8h10M9 4l4 4-4 4" /></svg>
}

export function ArrowLeft({ size = 16, className }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" strokeWidth="1.8" className={className} {...stroke}><path d="M13 8H3M7 4L3 8l4 4" /></svg>
}

export function ExternalArrow({ size = 14, className }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" strokeWidth="1.8" className={className} {...stroke}><path d="M6 3h7v7M13 3L4 12" /></svg>
}

export function Moon({ size = 18 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...stroke}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
}

export function Sun({ size = 18 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...stroke}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </svg>
  )
}

export function Instagram({ size = 18 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...stroke}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function Close({ size = 16 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" strokeWidth="1.8" {...stroke}><path d="M4 4l8 8M12 4l-8 8" /></svg>
}

export function Send({ size = 18 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="2" {...stroke}><path d="M5 12h13M13 6l6 6-6 6" /></svg>
}

export function Pulse({ size = 18 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...stroke}><path d="M4 12h3l2-6 4 12 2-6h5" /></svg>
}

export function Replay({ size = 16 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="2" {...stroke}><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
}

export function Play({ size = 16 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11l9.5-5.5z" /></svg>
}

export function Pause({ size = 16 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg>
}

export function Plus({ size = 20, className }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" strokeWidth="1.8" className={className} fill="none" stroke="currentColor" strokeLinecap="round"><path d="M10 3v14M3 10h14" /></svg>
}

export function WhatsApp({ size = 18 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...stroke}><path d="M4 20l1.4-4.2A8 8 0 1 1 8.2 18.6z" /></svg>
}

export function LinkIcon({ size = 18 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...stroke}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </svg>
  )
}

export function Check({ size = 28 }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth="2" fill="none" stroke="var(--cuText)" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
}

export function IdCard({ size = 22 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--cuText)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="flex-none mt-0.5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="12" r="2.5" />
      <path d="M14 10h4M14 14h3" />
    </svg>
  )
}
