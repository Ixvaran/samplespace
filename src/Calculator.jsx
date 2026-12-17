import React, { useState } from 'react'
import { Calculator as Icon } from 'lucide-react'
import { fmt } from './model'
import { mean, variance, estimates } from './stats'
import { Select } from './ui'

const sets = {
  two: {
    title: 'Dua tahap · UAS 2025/2026 nomor 1',
    fields: [
      ['N', 'Jumlah desa', '80'],
      ['M', 'Rumah per desa', '200'],
      ['m', 'Sampel per desa', '20'],
      ['sb', 'Ragam antarrata-rata desa (kosongkan untuk menghitung)', '0,12'],
      ['means', 'Rata-rata tiap desa', '3,5 4,2 3,8 4,5 3,9 4,1 3,7 4,3'],
      ['vars', 'Ragam di tiap desa', '0,64 0,81 0,72 0,90 0,68 0,76 0,70 0,85'],
    ],
  },
  ratio: {
    title: 'Variabel bantu · Contoh Bab 6',
    fields: [
      ['N', 'Populasi N', '100'],
      ['mu', 'Rata-rata x populasi', '3'],
      ['x', 'Data x', '1 2 3 4'],
      ['y', 'Data y', '3 5 5 7'],
    ],
  },
  population: {
    title: 'Tangkap ulang · UAS 2024/2025 nomor 2',
    fields: [
      ['t', 'Jumlah ditandai (t)', '300'],
      ['n', 'Jumlah tangkapan (n)', '300'],
      ['s', 'Bertanda tertangkap (s)', '70'],
    ],
  },
}
const num = (x) => Number(x.trim().replace(',', '.'))
const vector = (x) => x.trim().split(/\s+/).map(num)
const f = (x) => fmt(x, 5)
const positive = (x) => Number.isSafeInteger(x) && x > 0
function solve(id, v, method) {
  if (Object.keys(v).some((k) => k !== 'sb' && !v[k].trim())) return 'Isi semua data yang diperlukan.'
  if (id === 'population') {
    const [t, n, s] = [v.t, v.n, v.s].map(num)
    if (![t, n, s].every(positive) || s > n)
      return 'Gunakan bilangan bulat positif dengan s ≤ n. Untuk s = 0, estimasi tidak terdefinisi.'
    const inv = method === 'inverse',
      est = (t * n) / s,
      den = s * s * (s + Number(inv)),
      b = 2 * t * Math.sqrt((n * (n - s)) / den)
    return [
      'N̂ = ' + t + ' × ' + n + ' / ' + s + ' = ' + f(est) + ' individu.',
      'V̂ = ' +
        t +
        '² × ' +
        n +
        ' × (' +
        n +
        ' − ' +
        s +
        ') / ' +
        den +
        ' = ' +
        f((b * b) / 4) +
        '. Penyebutnya ' +
        (inv ? 's²(s + 1) untuk target s tetap.' : 's³ untuk n tetap.'),
      'B ≈ 2 SE = ' +
        f(b) +
        '. Rentang pendekatan ' +
        f(est - b) +
        ' hingga ' +
        f(est + b) +
        ' individu. Asumsi penangkapan ulang dengan pengembalian dan peluang sama.',
    ]
  }
  const N = num(v.N)
  if (id === 'two') {
    const M = num(v.M),
      m = num(v.m),
      means = vector(v.means),
      vars = vector(v.vars),
      n = means.length
    const sb = v.sb.trim() ? num(v.sb) : variance(means)
    if (
      ![N, M, m].every(positive) ||
      n > N ||
      m > M ||
      n < 2 ||
      m < 2 ||
      vars.length !== n ||
      [...vars, ...means, sb].some((x) => !Number.isFinite(x)) ||
      [...vars, sb].some((x) => x < 0)
    )
      return 'Gunakan dua daftar sama panjang, ragam nonnegatif, 2 ≤ n ≤ N dan 2 ≤ m ≤ M.'
    const a = ((1 - n / N) * sb) / n,
      b = ((1 - m / M) * mean(vars)) / (N * m),
      B = 2 * Math.sqrt(a + b),
      y = mean(means)
    return [
      'Ada ' +
        n +
        ' desa sampel berukuran sama. Rata-rata dari rata-rata desa = ' +
        f(y) +
        '. Total dugaan = ' +
        N +
        ' × ' +
        M +
        ' × ' +
        f(y) +
        ' = ' +
        f(y * N * M) +
        '.',
      'Ragam antarrata-rata dari data = ' +
        f(variance(means)) +
        '. Gunakan ' +
        f(sb) +
        ' sebagai taksiran ragam antarrata-rata sampel. Komponen antar = (1 − ' +
        n +
        '/' +
        N +
        ') × ' +
        f(sb) +
        ' / ' +
        n +
        ' = ' +
        f(a) +
        '.',
      'Komponen dalam = (1 − ' +
        m +
        '/' +
        M +
        ') × ' +
        f(mean(vars)) +
        ' / (' +
        N +
        ' × ' +
        m +
        ') = ' +
        fmt(b, 8) +
        '.',
      'Rata-rata = ' +
        f(y) +
        ' ± ' +
        f(B) +
        '. Total = ' +
        f(y * N * M) +
        ' ± ' +
        f(B * N * M) +
        '. Batas galat menggunakan 2 SE. Jika input dalam juta rupiah, hasil juga dalam juta rupiah.',
    ]
  }
  const x = vector(v.x),
    y = vector(v.y),
    mu = num(v.mu)
  if (
    !positive(N) ||
    x.length !== y.length ||
    x.length < 3 ||
    x.length > N ||
    [...x, ...y, mu].some((a) => !Number.isFinite(a)) ||
    !variance(x) ||
    !mean(x)
  )
    return 'Gunakan 3 sampai N pasangan. Nilai x harus bervariasi dengan rata-rata bukan nol.'
  return [
    'x̄ = ' + f(mean(x)) + ', ȳ = ' + f(mean(y)) + ', koreksi μₓ − x̄ = ' + f(mu - mean(x)) + '.',
    ...estimates(x, y, mu).map(({ c, estimate }, i) => {
      const n = x.length,
        residual = variance(y.map((a, j) => a - c * x[j])) * (i === 2 ? (n - 1) / (n - 2) : 1)
      const bound = 2 * Math.sqrt(((1 - n / N) * residual) / n)
      return (
        ['Tanpa koreksi', 'Rasio', 'Regresi', 'Selisih'][i] +
        ' · ' +
        f(mean(y)) +
        ' + ' +
        f(c) +
        ' × (' +
        f(mu - mean(x)) +
        ') = ' +
        f(estimate) +
        '. B ≈ ' +
        f(bound) +
        '. Total ≈ ' +
        f(N * estimate) +
        '.'
      )
    }),
    'Untuk SRS tanpa pengembalian, B ≈ 2√[(1 − n/N)s²ₑ/n]. Gunakan ragam residual y − cx dengan pembagi n − 2 untuk regresi dan n − 1 untuk yang lain.',
  ]
}
export function Calculator({ id }) {
  const group = sets[id]
  const initial = Object.fromEntries(group.fields.map(([k, , d]) => [k, d]))
  const [v, set] = useState(initial),
    [method, choose] = useState('direct')
  const output = solve(id, v, method)
  return (
    <details className="calc">
      <summary>
        <Icon size={20} /> Kalkulator · {group.title}
      </summary>
      <p>
        Ganti nilai untuk mencoba data sendiri.{' '}
        {id !== 'population' && 'Pisahkan angka dengan spasi. Gunakan koma atau titik untuk desimal.'}
      </p>
      {id === 'population' && (
        <Select
          label="Metode"
          value={method}
          onChange={choose}
          items={{ direct: 'Direct sampling', inverse: 'Inverse sampling' }}
        />
      )}
      <div className="fields">
        {group.fields.map(([k, label]) => (
          <label key={k}>
            {label}
            <input value={v[k]} onChange={(e) => set({ ...v, [k]: e.target.value })} />
          </label>
        ))}
      </div>
      <button
        className="more"
        onClick={() => {
          set(initial)
          choose('direct')
        }}
      >
        Pulihkan contoh
      </button>
      <div className="solution">
        {typeof output === 'string' ? (
          <p role="alert">{output}</p>
        ) : (
          <ol>
            {output.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        )}
      </div>
    </details>
  )
}
