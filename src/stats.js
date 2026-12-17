import { sample, range, random } from './model.js'
export const sum = (a) => a.reduce((x, y) => x + y, 0)
export const mean = (a) => sum(a) / a.length
export const variance = (a) => {
  const m = mean(a)
  return sum(a.map((v) => (v - m) ** 2)) / (a.length - 1)
}

export function villages(N = 192) {
  const r = random(5708)
  return range(N).map((i) => {
    const h = Math.floor(i / (N / 3)),
      group = Math.floor(i / 16)
    return { i, h, group, y: Math.round(22 + h * 20 + (group % 4) * 3 + (r() - 0.5) * [10, 22, 37][h]) }
  })
}
export function draw(pop, id, k, m, allocation, rand) {
  const N = pop.length,
    groups = N / 16
  let points, estimate, description
  if (id === 'two' || id === 'cluster') {
    const chosen = sample(range(groups), k, rand)
    const size = id === 'two' ? m : 16
    points = chosen.flatMap((g) => sample(pop.slice(g * 16, g * 16 + 16), size, rand))
    description =
      'Desa terpilih ' +
      chosen.map((i) => i + 1).join(', ') +
      '. ' +
      (size === 16
        ? 'Semua rumah tangga di desa ini diukur.'
        : 'Ambil ' + m + ' dari 16 rumah tangga di tiap desa terpilih.')
  } else if (id === 'systematic' || id === 'repeat') {
    const starts = sample(range(k), id === 'repeat' ? m : 1, rand)
    points = pop.filter((x) => starts.includes(x.i % k))
    description =
      'Awal acak ' +
      starts.map((i) => i + 1).join(', ') +
      '. Maju setiap ' +
      k +
      ' posisi menurut nomor rumah, lalu gabungkan jalur terpilih.'
  } else if (id === 'strata') {
    const strata = range(3).map((h) => pop.filter((x) => x.h === h))
    const w = strata.map((a, i) =>
      allocation === 'prop'
        ? 1
        : Math.sqrt(variance(a.map((x) => x.y)) / (allocation === 'opt' ? [1, 2, 6][i] : 1)),
    )
    const counts = [1, 1, 1]
    for (let i = 3; i < k; i++) {
      const score = w.map((v, h) =>
        counts[h] === strata[h].length ? -Infinity : (k * v) / sum(w) - counts[h],
      )
      counts[score.indexOf(Math.max(...score))]++
    }
    const sets = strata.map((a, h) => sample(a, counts[h], rand))
    points = sets.flat()
    estimate = mean(sets.map((set) => mean(set.map((u) => u.y))))
    description =
      'Alokasi tiga strata berukuran sama, dari atas ke bawah, adalah ' +
      counts.join(', ') +
      '. Bobot rata-rata tiap strata tetap ⅓.'
  } else {
    points = sample(pop, k, rand)
    description =
      'Setiap rumah tangga punya peluang yang sama untuk terpilih, sebesar ' + k + '/' + N + '.'
  }
  return { points, estimate: estimate ?? mean(points.map((u) => u.y)), description }
}
export function empirical(values, target) {
  const avg = mean(values),
    v = variance(values)
  return {
    bias: avg - target,
    se: Math.sqrt(v),
    v,
    avg,
    rmse: Math.sqrt(mean(values.map((x) => (x - target) ** 2))),
  }
}
export function estimates(x, y, mu) {
  const xb = mean(x),
    yb = mean(y)
  const slope = sum(x.map((v, i) => (v - xb) * (y[i] - yb))) / sum(x.map((v) => (v - xb) ** 2))
  return [0, yb / xb, slope, 1].map((c) => ({ c, estimate: yb + c * (mu - xb), intercept: yb - c * xb }))
}
export function catchFish(N, t, target, inverse, seed) {
  const rng = random(seed)
  const marked = new Set(sample(range(N), t, rng))
  const caught = []
  let s = 0
  while (inverse ? s < target : caught.length < target) {
    const i = Math.floor(rng() * N)
    caught.push(i)
    if (marked.has(i)) s++
  }
  const n = caught.length
  return {
    n,
    s,
    marked,
    counts: caught.reduce((a, i) => {
      a[i]++
      return a
    }, range(N).fill(0)),
    estimate: s ? (t * n) / s : NaN,
    bound: s ? 2 * t * Math.sqrt((n * (n - s)) / (s * s * (s + Number(inverse)))) : NaN,
  }
}
