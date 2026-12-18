import type { CSSProperties } from 'react'
import halo from '../../assets/brand/athena-halo.webp'
import bust from '../../assets/brand/athena-bust.webp'

// Athena's small avatar: a turning halo behind her bust in a navy disc.
export default function AthenaAvatar({ size = 40 }: { size?: number }) {
  return (
    <span className="ava" aria-hidden="true" style={{ '--s': `${size}px` } as CSSProperties}>
      <img className="hl" src={halo} alt="" />
      <span className="dk"><img className="bu" src={bust} alt="" /></span>
    </span>
  )
}
