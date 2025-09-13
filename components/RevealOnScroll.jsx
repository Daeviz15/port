"use client"

import { useEffect, useRef, useState } from "react"

const RevealOnScroll = ({ children, delay = 0, direction = "up", distance = 50 }) => {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setTimeout(() => {
            setIsVisible(true)
            if (ref.current) {
              ref.current.classList.add("visible")
            }
          }, delay)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay, isVisible])

  const getTransform = () => {
    switch (direction) {
      case "up":
        return `translateY(${distance}px)`
      case "down":
        return `translateY(-${distance}px)`
      case "left":
        return `translateX(${distance}px)`
      case "right":
        return `translateX(-${distance}px)`
      case "scale":
        return "scale(0.9)"
      case "rotate":
        return "rotate(10deg) scale(0.9)"
      default:
        return `translateY(${distance}px)`
    }
  }

  return (
    <div
      ref={ref}
      className="reveal-enhanced"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : getTransform(),
        transition: `all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export const FadeInUp = ({ children, delay = 0 }) => (
  <RevealOnScroll delay={delay} direction="up" distance={30}>
    {children}
  </RevealOnScroll>
)

export const FadeInLeft = ({ children, delay = 0 }) => (
  <RevealOnScroll delay={delay} direction="left" distance={40}>
    {children}
  </RevealOnScroll>
)

export const FadeInRight = ({ children, delay = 0 }) => (
  <RevealOnScroll delay={delay} direction="right" distance={40}>
    {children}
  </RevealOnScroll>
)

export const ScaleIn = ({ children, delay = 0 }) => (
  <RevealOnScroll delay={delay} direction="scale">
    {children}
  </RevealOnScroll>
)

export const RotateIn = ({ children, delay = 0 }) => (
  <RevealOnScroll delay={delay} direction="rotate">
    {children}
  </RevealOnScroll>
)

export default RevealOnScroll
