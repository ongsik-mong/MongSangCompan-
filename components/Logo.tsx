"use client"

import { useState } from "react"

type LogoSize = "sm" | "md" | "lg"

const sizeMap = {
  sm: { width: 40, height: 40 },
  md: { width: 80, height: 80 },
  lg: { width: 120, height: 120 },
}

interface LogoProps {
  size?: LogoSize
  className?: string
}

function LogoGraphic({ width, height }: { width: number; height: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      width={width}
      height={height}
      className="flex-shrink-0"
      style={{ width, height }}
      aria-label="몽상컴퍼니 로고"
    >
      <defs>
        <linearGradient id="logo-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#logo-bg)" />
      <text
        x="60"
        y="72"
        fontFamily="system-ui, Arial, sans-serif"
        fontSize="42"
        fontWeight="bold"
        fill="white"
        textAnchor="middle"
      >
        MSC
      </text>
    </svg>
  )
}

export default function Logo({ size = "sm", className = "" }: LogoProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const { width: displayW, height: displayH } = sizeMap[size]

  if (!imgFailed) {
    return (
      <img
        src="/logo.png"
        alt="몽상컴퍼니 로고"
        width={displayW}
        height={displayH}
        className={`object-contain flex-shrink-0 ${className}`}
        onError={() => setImgFailed(true)}
        style={{ width: displayW, height: displayH }}
        loading="eager"
      />
    )
  }

  return (
    <div className={className} style={{ width: displayW, height: displayH }}>
      <LogoGraphic width={displayW} height={displayH} />
    </div>
  )
}
