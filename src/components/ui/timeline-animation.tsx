"use client"

import { motion, useInView } from "framer-motion"
import { RefObject, useMemo } from "react"

interface TimelineContentProps {
  children: React.ReactNode
  animationNum: number
  customVariants?: any
  timelineRef: RefObject<HTMLElement>
  className?: string
  as?: keyof JSX.IntrinsicElements
  style?: React.CSSProperties
}

export function TimelineContent({
  children,
  animationNum,
  customVariants,
  timelineRef,
  className,
  as = "div",
  style,
  ...props
}: TimelineContentProps) {
  const isInView = useInView(timelineRef, { once: true, margin: "-100px" })

  const variants = useMemo(
    () =>
      customVariants || {
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: {
            delay: i * 0.3,
            duration: 0.7,
          },
        }),
        hidden: {
          opacity: 0,
          y: 40,
        },
      },
    [customVariants]
  )

  const Component = motion[as as keyof typeof motion] as any

  return (
    <Component
      custom={animationNum}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </Component>
  )
}
