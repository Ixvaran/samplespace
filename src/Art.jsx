import React, { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { range, sample, random } from './model'
import fish from './art/fish.webp'
import village from './art/village.webp'

const rng = random(442)
const dots = range(685).map((i) => {
  const a = i * 2.399963,
    r = Math.sqrt((i + 0.5) / 685)
  return [189 + 144 * r * Math.cos(a), 175 + 144 * r * Math.sin(a), 1.12 + rng() * 0.66]
})
const stipple = range(4600)
  .map(() => {
    const a = rng() * 6.283,
      r = Math.sqrt(1 - rng() ** 3)
    const x = r * Math.cos(a),
      y = r * Math.sin(a)
    if (y - x < rng() * 1.58 - 0.25) return null
    return [189 + x * 144, 175 + y * 144, 0.22 + rng() * 0.62]
  })
  .filter(Boolean)
const shadow = range(1100).map(() => {
  const a = rng() * 6.283,
    r = rng() ** 0.7
  return [189 + 111 * r * Math.cos(a), 319 + 13 * r * Math.sin(a), rng() * 0.7]
})
const circles = (pts) => pts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)
const population = (
  <g fill="currentColor">
    <g opacity=".5">{circles(shadow)}</g>
    <circle
      cx="189"
      cy="175"
      r="144"
      fill="var(--paper)"
      stroke="currentColor"
      strokeWidth=".7"
      strokeDasharray="2 3"
    />
    {circles(dots)}
    <g opacity=".74">{circles(stipple)}</g>
    <ellipse
      cx="265"
      cy="175"
      rx="67"
      ry="110"
      fill="url(#slice)"
      stroke="currentColor"
      strokeWidth="1.3"
      transform="rotate(6 265 175)"
    />
    <g opacity=".58">
      {circles(
        range(2100).map(() => {
          const a = rng() * 6.283,
            r = Math.sqrt(1 - rng() ** 3)
          return [265 + 66 * r * Math.cos(a), 175 + 109 * r * Math.sin(a), rng() * 0.72]
        }),
      )}
    </g>
    {[116, 175, 233].map((y, i) => (
      <path
        key={y}
        d={`M${61 - (i % 2) * 15} ${y - 14} c-66 3 -31 34 107 40 q143 8 171 -20`}
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="4 5"
        fill="none"
      />
    ))}
  </g>
)
const target = [
  [475, 154],
  [503, 144],
  [522, 166],
  [458, 178],
  [490, 172],
  [509, 192],
  [476, 202],
  [495, 214],
  [529, 187],
  [488, 188],
  [503, 160],
  [461, 193],
]
export function Globe() {
  const [seed, set] = useState(426)
  const r = random(seed)
  const selected = sample(dots, target.length, r).sort((a, b) => a[1] - b[1])
  const paths = sample(selected.slice(2, 10), 4, r).sort((a, b) => a[1] - b[1])
  return (
    <div className="globe">
      <svg
        viewBox="-12 0 595 355"
        aria-label="Dua belas titik oranye terpilih dari populasi 685 titik"
        role="img"
      >
        <defs>
          <radialGradient id="slice" cx="75%" cy="67%" r="76%">
            <stop stopColor="var(--paper)" stopOpacity=".96" />
            <stop offset=".72" stopColor="var(--paper)" stopOpacity=".8" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".42" />
          </radialGradient>
        </defs>
        {population}
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M54 55 q2 18 23 22 m-5 -8 6 8 -10 3 M532 96 q6 19 -12 29 m2 -9 -3 10 10 -1" />
          <circle cx="493" cy="179" r="54" fill="var(--paper)" strokeWidth="1.5" strokeDasharray="4 5" />
        </g>
        <g fill="currentColor" fontFamily="Caveat" fontSize="28" fontWeight="600">
          <text x="8" y="50" transform="rotate(-10 8 50)">
            Populasi
          </text>
          <text x="487" y="94" transform="rotate(-10 487 94)">
            Sampel
          </text>
        </g>
        <g key={seed} fill="var(--orange)" className="picked">
          {paths.map(([x, y], i) => (
            <path
              key={i}
              stroke="var(--orange)"
              strokeWidth="1.6"
              strokeDasharray="5 4"
              fill="none"
              d={`M${x} ${y} Q${(x + 475) / 2} ${y - 72 + i * 14} 460 ${162 + i * 9}`}
            />
          ))}
          {selected.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.9" stroke="var(--paper)" strokeWidth="1.4" />
          ))}
          {target.map(([x, y], i) => (
            <circle
              key={i}
              className="fly"
              style={{
                '--dx': selected[i][0] - x + 'px',
                '--dy': selected[i][1] - y + 'px',
                animationDelay: i * 32 + 'ms',
              }}
              cx={x + r() * 7 - 3}
              cy={y + r() * 7 - 3}
              r="4.5"
            />
          ))}
        </g>
      </svg>
      <button className="shuffle" onClick={() => set(seed + 1)}>
        <Shuffle size={17} /> Acak sampel
      </button>
    </div>
  )
}

export function Art({ id }) {
  const rand = random(138)
  if (id !== 'ratio') return <img alt="" src={id === 'population' ? fish : village} />
  return (
    <svg
      className="scatter"
      viewBox="0 0 400 200"
      role="img"
      aria-label="Grafik hubungan linier dua variabel"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M55 18V171H372 m-7 -3 7 3 -7 3 M52 25l3 -7 3 7" />
      </g>
      <g fontFamily="Georgia" fontStyle="italic" fontSize="19" fill="currentColor">
        <text x="37" y="24">
          y
        </text>
        <text x="378" y="178">
          x
        </text>
        <text x="257" y="141" fontSize="18">
          ŷ = β₀ + β₁ x
        </text>
      </g>
      <g fill="currentColor" fontSize="12" textAnchor="middle">
        {range(6).map((i) => (
          <g key={i}>
            <text x={55 + 54 * i} y="188">
              {10 * i}
            </text>
            <path d={`M${55 + 54 * i} 167v8`} stroke="currentColor" />
          </g>
        ))}
        {range(4).map((i) => (
          <g key={i}>
            <text x="36" y={144 - 34 * i}>
              {20 + i * 20}
            </text>
            <path d={`M51 ${140 - i * 34}h8`} stroke="currentColor" />
          </g>
        ))}
      </g>
      <path stroke="#ee511a" strokeWidth="2" d="M60 151L359 33" />
      {range(68).map((i) => {
        let x = 74 + i * 4.1
        return (
          <circle
            key={i}
            cx={x}
            cy={175 - 0.395 * x + (rand() + rand() - 1) * 42}
            r={rand() + 1.7}
            fill={rand() > 0.72 ? '#ee511a' : 'currentColor'}
          />
        )
      })}
    </svg>
  )
}
