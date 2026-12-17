import React, { useEffect, useState } from 'react'
import katex from 'katex'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { read, save } from './model'

export function useStored(key, def) {
  const [val, set] = useState(() => read(key, def))
  useEffect(() => save(key, val), [key, val])
  return [val, set]
}
export function MathText({ children, display = false }) {
  const render = (s, i) => (
    <span
      key={i}
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(s, { displayMode: display, throwOnError: false, strict: 'ignore' }),
      }}
    />
  )
  if (display) return <div className="equation">{render(children, 0)}</div>
  return <>{children?.split('$').map((s, i) => (i % 2 ? render(s, i) : s))}</>
}
export function Back({ to = '', children = 'Persiapan UAS' }) {
  return (
    <a className="back" href={'#' + to}>
      <ArrowLeft size={17} />
      {children}
    </a>
  )
}
export function Link({ to, children, alt = false }) {
  return (
    <a className={'btn ' + (alt ? 'alt' : '')} href={'#' + to}>
      {children}
      <ArrowRight size={18} />
    </a>
  )
}
export function Select({ value, onChange, items, label }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {Object.entries(items).map(([k, v]) => (
        <option key={k} value={k}>
          {v}
        </option>
      ))}
    </select>
  )
}
