'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Pin3D({
  children,
  title,
  href,
  className,
  containerClassName,
}: {
  children: React.ReactNode
  title?: string
  href?: string
  className?: string
  containerClassName?: string
}) {
  const [transform, setTransform] = useState('translate(-50%,-50%) rotateX(0deg)')

  const onMouseEnter = () => {
    setTransform('translate(-50%,-50%) rotateX(40deg) scale(0.8)')
  }
  const onMouseLeave = () => {
    setTransform('translate(-50%,-50%) rotateX(0deg) scale(1)')
  }
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setTransform(
      `translate(-50%,-50%) rotateX(40deg) scale(0.8) translateY(${-y + rect.height / 2}px) translateX(${-x + rect.width / 2}px)`
    )
  }

  return (
    <div
      className={cn('relative group/pin z-50 cursor-pointer', containerClassName)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
    >
      <div
        style={{
          perspective: '1000px',
          transform: 'rotateX(70deg) translateZ(0deg)',
        }}
        className="absolute left-1/2 top-1/2 ml-[0.09375rem] mt-4 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          style={{
            transform: transform,
          }}
          className="absolute left-1/2 top-1/2 flex items-start justify-start rounded-2xl border border-white/[0.1] bg-white p-4 shadow-xl transition duration-700 group-hover/pin:border-white/[0.2]"
        >
          <div className={cn('relative z-50', className)}>{children}</div>
        </div>
      </div>
      <PinContainer title={title} href={href} />
    </div>
  )
}

export const PinContainer = ({
  children,
  title,
  href,
  className,
  containerClassName,
}: {
  children?: React.ReactNode
  title?: string
  href?: string
  className?: string
  containerClassName?: string
}) => {
  return (
    <div
      className={cn(
        'relative z-50 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.1] bg-dark-navy p-4 shadow-xl',
        containerClassName
      )}
    >
      <div className="relative z-50">{children}</div>
      {title && (
        <div className="relative z-50 mt-4 text-base font-bold text-white">{title}</div>
      )}
      {href && (
        <div className="relative z-50 mt-2 text-sm text-warm-yellow">{href}</div>
      )}
    </div>
  )
}

