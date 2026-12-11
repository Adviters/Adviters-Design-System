import type { ImgHTMLAttributes } from 'react'
import { cx } from '../cx'
import { useIsDark } from '../theme/useIsDark'

export function Logo({
  src,
  srcOnDark,
  alt,
  width,
  height,
  className,
}: {
  src: string
  srcOnDark?: string
  alt: string
  width?: number
  height?: number
  className?: string
}) {
  const isDark = useIsDark()
  const resolved = isDark && srcOnDark ? srcOnDark : src
  return <img src={resolved} alt={alt} width={width} height={height} className={className} />
}

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'alt'> & { alt: string }

export function Image({ alt, className, ...props }: ImageProps) {
  return (
    <img
      alt={alt}
      className={cx('max-w-full rounded-md border border-border bg-surface object-cover', className)}
      {...props}
    />
  )
}
