export const titles = {
  intro: 'Pengantar Metode Sampling',
  survey: 'Instrumen Survei',
  srs: 'Simple Random Sampling',
  systematic: 'Sampling Sistematik',
  repeat: 'Sampling Sistematik Berulang',
  strata: 'Stratified Random Sampling',
  cluster: 'Cluster Sampling',
  two: 'Two-Stage Cluster Sampling',
  population: 'Estimasi Ukuran Populasi',
  ratio: 'Estimasi Rasio, Regresi & Selisih',
}
export const focus = ['ratio', 'population', 'two']
export const chapter = (id) =>
  [
    'Pertemuan 1',
    'Pertemuan 2',
    'Pertemuan 3',
    'Pertemuan 4',
    'Pertemuan 5',
    'Pertemuan 6',
    'Pertemuan 7',
    'Scheaffer · Bab 9',
    'Scheaffer · Bab 10',
    'Scheaffer · Bab 6',
  ][Object.keys(titles).indexOf(id)]
export const range = (n) => Array.from({ length: n }, (_, i) => i)
export function random(seed) {
  seed = Math.imul(seed, 2654435761) >>> 0
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export function sample(pop, n, rng = Math.random) {
  const a = [...pop]
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(rng() * (a.length - i))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, n)
}
export const fmt = (x, digits = 3) =>
  Number.isFinite(x) ? x.toLocaleString('id-ID', { maximumFractionDigits: digits }) : '—'
export function read(key, def) {
  try {
    return JSON.parse(localStorage.getItem('ss.' + key)) ?? def
  } catch {
    return def
  }
}
export function save(key, val) {
  try {
    localStorage.setItem('ss.' + key, JSON.stringify(val))
  } catch {}
}
