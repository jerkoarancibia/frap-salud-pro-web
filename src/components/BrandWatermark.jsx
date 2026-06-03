import logoFull from '../assets/logo-frap-full.png'
import logoIcon from '../assets/logo-frap-icon-transparent.png'

const positions = {
  'left-center': 'absolute left-0 top-1/2 -translate-x-[32%] -translate-y-1/2',
  'right-center': 'absolute right-0 top-1/2 translate-x-[32%] -translate-y-1/2',
  'top-right': 'absolute right-0 top-0 translate-x-[24%] -translate-y-[18%]',
  'bottom-left': 'absolute bottom-0 left-0 -translate-x-[24%] translate-y-[18%]',
  'footer-left': 'absolute bottom-0 left-0 -translate-x-[28%] translate-y-[22%]',
  'footer-right': 'absolute right-0 top-1/2 translate-x-[30%] -translate-y-1/2',
}

export default function BrandWatermark({
  variant = 'icon',
  position = 'top-right',
  size = 'clamp(260px, 24vw, 520px)',
  opacity,
  className = '',
}) {
  const logo = variant === 'full' ? logoFull : logoIcon
  const positionClass = positions[position] || positions['top-right']
  const style = {
    width: size,
    height: size,
    ...(opacity !== undefined ? { opacity } : {}),
  }

  return (
    <img
      src={logo}
      alt=""
      aria-hidden="true"
      style={style}
      className={`pointer-events-none select-none object-contain ${positionClass} ${className}`}
    />
  )
}
