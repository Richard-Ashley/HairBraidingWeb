import React from 'react'

type Props = {
  data: number[]
  width?: number
  height?: number
  color?: string
}

export default function AreaChart({ data, width = 600, height = 160, color = '#5b7cff' }: Props) {
  const max = Math.max(...data, 1)
  const stepX = width / (data.length - 1)
  const points = data.map((d, i) => [i * stepX, height - (d / max) * height])
  const path = points.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(' ')
  const fillPath = `${path} L ${width} ${height} L 0 ${height} Z`
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0.0} />
        </linearGradient>
      </defs>
      <path d={fillPath} fill="url(#areaGrad)" />
      <path d={path} fill="none" stroke={color} strokeWidth={2} />
    </svg>
  )
}
