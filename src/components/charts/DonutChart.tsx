import React from 'react'

type Props = {
  value: number
  size?: number
  thickness?: number
  color?: string
}

export default function DonutChart({ value, size = 160, thickness = 14, color = '#5b7cff' }: Props) {
  const r = (size - thickness) / 2
  const c = Math.PI * 2 * r
  const pct = Math.max(0, Math.min(100, value))
  const dash = (pct / 100) * c
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}> 
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#e5e7eb" strokeWidth={thickness} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={thickness} fill="none" strokeDasharray={`${dash} ${c}`} strokeLinecap="round" />
      </g>
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize={18} fill="currentColor">{Math.round(pct)}%</text>
    </svg>
  )
}
