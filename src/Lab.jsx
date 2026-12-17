import React, { useState } from 'react'
import { Shuffle, Play } from 'lucide-react'
import { titles, range, sample, fmt, random } from './model'
import { mean, draw, villages, empirical, estimates, catchFish } from './stats'
import { Back, Select, Link, MathText } from './ui'
import './lab.css'
import { Calculator } from './Calculator'

function Slider({ label, value, set, min = 1, max, step = 1 }) {
  return (
    <label className="slider">
      <span>
        {label}
        <b>{fmt(value)}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  )
}
function Metrics({ items }) {
  return (
    <div className="metrics">
      {Object.entries(items).map(([k, v]) => (
        <div key={k}>
          <small>{k}</small>
          <strong>{typeof v === 'string' ? v : fmt(v)}</strong>
        </div>
      ))}
    </div>
  )
}
function ShuffleBtn({ set, children = 'Acak sampel' }) {
  return (
    <button className="btn" onClick={() => set((v) => v + 1)}>
      <Shuffle size={18} />
      {children}
    </button>
  )
}
const instructions = {
  intro:
    'Bedakan parameter dan statistik. Bandingkan nilai seluruh populasi dengan rata-rata rumah yang terpilih.',
  survey:
    'Bagaimana jika orang yang menjawab survei berbeda dari yang tidak menjawab? Amati bias nonrespons.',
  srs: 'Undi rumah tangga satu per satu tanpa pengembalian. Perhatikan perubahan rata-rata saat ukuran sampel bertambah.',
  systematic:
    'Pilih satu awal acak lalu ikuti jarak tetap. Nomor rumah dibaca dari kiri ke kanan, baris demi baris.',
  repeat: 'Pilih beberapa awal berbeda tanpa pengembalian. Setiap warna menandai satu jalur sistematik.',
  strata:
    'Ambil sampel dari setiap strata. Ubah alokasi untuk melihat pengaruh keragaman dan biaya terhadap pembagian sampel.',
  cluster:
    'Pilih desa secara acak lalu ukur seluruh rumah tangga di desa terpilih. Setiap desa berisi 16 rumah.',
  two: 'Pilih desa sebagai unit primer (PSU), lalu undi rumah tangga di dalamnya sebagai unit sekunder (SSU).',
  population:
    'Tandai sebagian ikan, lepas, dan tunggu hingga tercampur. Bandingkan aturan berhenti direct dan inverse sampling.',
  ratio: 'Ubah pola hubungan x dan y. Bandingkan empat penduga rata-rata pada pasangan data yang sama.',
}
export function Lab({ id }) {
  const key = Object.hasOwn(titles, id) ? id : 'two'
  return (
    <div className="page">
      <Back />
      <div className="labTitle">
        <h1>Lab Sampling</h1>
        <Select
          value={key}
          onChange={(k) => (location.hash = 'lab/' + k)}
          items={titles}
          label="Metode simulasi"
        />
      </div>
      <p className="lead">{instructions[key]}</p>
      {key === 'ratio' ? (
        <Ratio />
      ) : key === 'population' ? (
        <Fish />
      ) : key === 'survey' ? (
        <Survey />
      ) : (
        <Design id={key} />
      )}
      {['population', 'two', 'ratio'].includes(key) && <Calculator id={key} />}
      <div className="actions belowLab">
        <Link to={'materi/' + key} alt>
          Baca materi
        </Link>
        <Link to={'bank/' + key}>Latihan UAS</Link>
      </div>
    </div>
  )
}
const defaults = { two: 4, cluster: 3, systematic: 8, repeat: 12, strata: 36 }
function Design({ id }) {
  const [N, resize] = useState(192)
  const [k, setK] = useState(defaults[id] || 32)
  const [m, setM] = useState(id === 'repeat' ? 3 : 5)
  const [seed, shuffle] = useState(1234)
  const [allocation, allocate] = useState('prop')
  const [stage, setStage] = useState(2)
  const group = id === 'two' || id === 'cluster',
    system = id === 'systematic' || id === 'repeat'
  const pop = villages(N),
    target = mean(pop.map((v) => v.y))
  const { points, estimate, description } = draw(pop, id, k, m, allocation, random(seed))
  const selected = new Set(points.map((p) => p.i)),
    clusters = new Set(points.map((p) => p.group))
  const first = stage === 1 && id === 'two'
  const [runs, setRuns] = useState(null)
  const reset = (fn) => (v) => {
    fn(v)
    setRuns(null)
  }
  function simulate() {
    const r = random(seed + 44)
    const method = range(1000).map(() => draw(pop, id, k, m, allocation, r).estimate)
    const srs = range(1000).map(() => draw(pop, 'srs', points.length, 0, '', r).estimate)
    setRuns([method, srs])
  }
  const rows = N / 16
  const colors = ['#eb5115', '#2a9074', '#8463b8', '#ce811c', '#267eac', '#a24848']
  return (
    <>
      <div className="labGrid">
        <div className="canvas">
          <svg viewBox={`0 0 620 ${rows * 27 + 24}`} role="img" aria-label={description}>
            {range(rows).map((i) => (
              <g key={i}>
                {(group || id === 'strata') && (
                  <rect
                    x="42"
                    y={11 + i * 27}
                    width="564"
                    height="26"
                    rx="5"
                    fill={
                      group
                        ? clusters.has(i)
                          ? 'var(--wash)'
                          : 'var(--paper)'
                        : ['#89b49d33', '#ffa16930', '#a29bca33'][Math.floor(i / (rows / 3))]
                    }
                    stroke={group && clusters.has(i) ? 'var(--orange)' : 'none'}
                  />
                )}
                <text x="26" textAnchor="middle" y={29 + 27 * i} fontSize="12" fill="var(--muted)">
                  {group ? i + 1 : i * 16 + 1}
                </text>
              </g>
            ))}
            {pop.map(({ i, y }) => {
              const on = selected.has(i) && !first
              return (
                <circle
                  key={i}
                  className={on ? 'samplePoint' : ''}
                  cx={60 + (i % 16) * 35}
                  cy={24 + Math.floor(i / 16) * 27}
                  r={on ? 8 : 5.6}
                  fill={
                    on
                      ? id === 'repeat'
                        ? colors[[...new Set(points.map((v) => v.i % k))].indexOf(i % k)]
                        : 'var(--orange)'
                      : 'var(--ink)'
                  }
                  opacity={on ? 1 : 0.23 + y / 240}
                >
                  <title>
                    Rumah {i + 1} · {y} kWh
                  </title>
                </circle>
              )
            })}
          </svg>
          <p>
            {first
              ? 'Desa terpilih ditandai bingkai oranye. Tentukan berapa rumah yang akan diundi di setiap desa.'
              : description}
          </p>
          <Metrics
            items={{
              'Populasi (N)': N,
              'Rumah terpilih': first ? 0 : points.length,
              'μ (kWh)': target,
              'ȳ penduga (kWh)': first ? '—' : estimate,
            }}
          />
        </div>
        <div className="controls">
          <h2>{titles[id]}</h2>
          {!group && !system && id !== 'strata' && (
            <Slider
              label="Banyak rumah (N)"
              min={96}
              max={384}
              step={48}
              value={N}
              set={reset((v) => {
                resize(v)
                setK(Math.min(v, k))
              })}
            />
          )}
          {system ? (
            <label>
              Interval k
              <Select
                label="Interval"
                items={Object.fromEntries([4, 6, 8, 12, 16, 24, 32, 48].map((n) => [n, n]))}
                value={k}
                onChange={reset((v) => {
                  setK(+v)
                  setM(Math.min(m, +v))
                })}
              />
            </label>
          ) : (
            <Slider
              label={group ? 'Banyak desa (n)' : 'Ukuran sampel (n)'}
              min={id === 'strata' ? 6 : 1}
              max={group ? rows : N}
              value={k}
              set={reset(setK)}
            />
          )}
          {id === 'two' && <Slider label="Rumah per desa (m)" value={m} max={16} set={reset(setM)} />}
          {id === 'repeat' && (
            <Slider label="Banyak jalur" value={m} min={2} max={Math.min(k, 6)} set={reset(setM)} />
          )}
          {id === 'strata' && (
            <>
              <Select
                label="Alokasi"
                value={allocation}
                onChange={reset(allocate)}
                items={{ prop: 'Proporsional', neyman: 'Neyman', opt: 'Optimum (biaya 1, 2, 6)' }}
              />
              <p>
                Keragaman terbesar ada di strata ketiga. Alokasi optimum memakai bobot NₕSₕ/√cₕ dengan
                total n yang kamu pilih.
              </p>
            </>
          )}
          {id === 'two' ? (
            <div className="actions">
              <button
                className="btn alt"
                onClick={() => {
                  shuffle(seed + 1)
                  setStage(1)
                  setRuns(null)
                }}
              >
                1. Undi desa
              </button>
              <button
                className="btn"
                onClick={() => {
                  setStage(2)
                  if (!first) shuffle(seed + 1)
                }}
              >
                {first ? '2. Undi rumah' : 'Acak keduanya'}
              </button>
            </div>
          ) : (
            <ShuffleBtn set={shuffle} />
          )}
          <p>
            {group ? 'Satu baris mewakili satu desa.' : 'Nomor kiri menandai rumah pertama tiap baris.'}{' '}
            Tiap titik menunjukkan konsumsi listrik satu rumah. Arahkan kursor untuk melihat nilainya.
          </p>
          {!first && <b>Galat sampel ini · {fmt(estimate - target)} kWh</b>}
        </div>
      </div>
      <div className="sectionTitle">
        <h2>Distribusi sampling</h2>
      </div>
      <p>
        Ulangi pengambilan sampel dengan ukuran yang sama. Garis putus-putus menandai rata-rata populasi.
      </p>
      <button className="btn alt" onClick={simulate}>
        <Play size={17} />
        Jalankan 1.000 kali
      </button>
      {runs && <Histograms runs={runs} id={id} target={target} />}
    </>
  )
}
function Histograms({ runs, id, target }) {
  const spread = Math.max(1, ...runs.flat().map((v) => Math.abs(v - target))) * 1.02
  const bins = runs.map((a) =>
    a.reduce((arr, x) => {
      arr[Math.round(15 + (15 * (x - target)) / spread)]++
      return arr
    }, Array(31).fill(0)),
  )
  const peak = Math.max(...bins.flat())
  return (
    <>
      <div className="formulas hist">
        {bins.map((b, i) => {
          const stats = empirical(runs[i], target)
          return (
            <div key={i} className="panel">
              <h3>{i ? 'SRS pembanding' : titles[id]}</h3>
              <svg viewBox="0 0 496 185">
                {b.map((n, j) => (
                  <rect
                    key={j}
                    x={j * 16}
                    y={149 - (135 * n) / peak}
                    width="15"
                    height={(135 * n) / peak}
                    fill={i ? '#539682' : 'var(--orange)'}
                  >
                    <title>
                      {fmt(target + ((j - 15) * spread) / 15)} kWh · {n} kali
                    </title>
                  </rect>
                ))}
                <path d="M248 5V152" stroke="currentColor" strokeDasharray="4 3" strokeWidth="2" />
                {[0, 1, 2].map((j) => (
                  <text
                    key={j}
                    x={j * 218 + 30}
                    y={171}
                    textAnchor="middle"
                    fontSize="13"
                    fill="currentColor"
                  >
                    {fmt(target + (j - 1) * spread, 2)}
                  </text>
                ))}
              </svg>
              <Metrics
                items={{ 'Bias empiris': stats.bias, Varians: stats.v, SE: stats.se, RMSE: stats.rmse }}
              />
            </div>
          )
        })}
      </div>
      <p>
        Bias empiris mengukur selisih rata-rata 1.000 dugaan terhadap μ. SE adalah simpangan baku dugaan.
        RMSE menggabungkan bias dan sebaran. Nilai yang lebih kecil berarti galat tipikal lebih kecil
        pada populasi ini.
      </p>
    </>
  )
}
function Ratio() {
  const [intercept, setI] = useState(12),
    [slope, setB] = useState(1.3),
    [noise, setNoise] = useState(12),
    [seed, set] = useState(61),
    [n, size] = useState(12)
  const r = random(775)
  const x = range(100).map((i) => i / 2 + 1),
    y = x.map((v) => intercept + slope * v + noise * (r() - 0.5))
  const sel = sample(range(100), n, random(seed))
  const xs = sel.map((i) => x[i]),
    ys = sel.map((i) => y[i]),
    mu = mean(x)
  const estimatesList = estimates(xs, ys, mu)
  const colors = ['var(--line)', 'var(--orange)', '#359475', '#9370cb']
  const X = (x) => 40 + x * 10,
    Y = (y) => 284 - y * 1.76
  return (
    <>
      <div className="labGrid">
        <div className="canvas">
          <svg viewBox="0 0 610 348">
            <defs>
              <clipPath id="bounds">
                <rect x="40" y="0" width="540" height="320" />
              </clipPath>
            </defs>
            {range(6).map((i) => (
              <g key={i} fill="currentColor" fontSize="13">
                <text x="9" y={Y(i * 25) + 4}>
                  {i * 25}
                </text>
                <text x={X(i * 10)} y="335">
                  {i * 10}
                </text>
                <path d={`M40 ${Y(i * 25)}h540`} stroke="var(--rule)" />
              </g>
            ))}
            <path d="M40 12V316" stroke="currentColor" />
            <text x="16" y="26" fill="currentColor">
              y
            </text>
            <text x="582" y="335" fill="currentColor">
              x
            </text>
            <g clipPath="url(#bounds)">
              {x.map((v, i) => (
                <circle
                  key={i}
                  cx={X(v)}
                  cy={Y(y[i])}
                  r={sel.includes(i) ? 5 : 3}
                  fill="currentColor"
                  opacity={sel.includes(i) ? 1 : 0.17}
                />
              ))}
              <path d={`M${X(mu)} 0V318`} stroke="currentColor" strokeDasharray="4 4" />
              {estimatesList.map(({ c, intercept, estimate }, i) => (
                <g key={i} stroke={colors[i]}>
                  <path d={`M40 ${Y(intercept)} L580 ${Y(intercept + c * 54)}`} strokeWidth="2.2" />
                  <circle cx={X(mu)} cy={Y(estimate)} r="5" fill={colors[i]} />
                </g>
              ))}
            </g>
          </svg>
          <p>
            Titik gelap adalah sampel. Baca perpotongan tiap garis dengan garis vertikal di μₓ ={' '}
            {fmt(mu)}.
          </p>
          <Metrics items={{ 'Sampel x̄': mean(xs), 'Sampel ȳ': mean(ys), 'Populasi μᵧ': mean(y) }} />
        </div>
        <div className="controls">
          <h2>Variabel bantu</h2>
          <Slider label="Intersep" min={0} max={30} value={intercept} set={setI} />
          <Slider label="Kemiringan" value={slope} set={setB} min={0} max={2} step={0.1} />
          <Slider label="Lebar galat acak" min={0} max={36} value={noise} set={setNoise} />
          <Slider label="Ukuran sampel" min={3} max={100} value={n} set={size} />
          <ShuffleBtn set={set} />
        </div>
      </div>
      <MathText display>{String.raw`\hat\mu=\bar y+c(\mu_x-\bar x)`}</MathText>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Penduga</th>
              <th>Koefisien c</th>
              <th>Estimasi</th>
              <th>Galat</th>
            </tr>
          </thead>
          <tbody>
            {estimatesList.map(({ c, estimate }, i) => (
              <tr key={i}>
                <th>
                  <i style={{ background: colors[i] }} />
                  {['Rata-rata', 'Rasio', 'Regresi', 'Selisih'][i]}
                </th>
                <td>{fmt(c)}</td>
                <td>{fmt(estimate)}</td>
                <td>{fmt(estimate - mean(y))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Coba intersep nol dan galat nol untuk melihat kapan rasio tepat. Kemudian ubah kemiringan menjadi
        satu untuk mencoba penduga selisih. Galat pada satu sampel belum menentukan efisiensi jangka
        panjang.
      </p>
    </>
  )
}
function Fish() {
  const [inverse, mode] = useState(false),
    [seed, set] = useState(42),
    [t, tag] = useState(32),
    [goal, change] = useState(30),
    [step, go] = useState(2)
  const { n, s, counts, estimate, bound, marked } = catchFish(120, t, goal, inverse, seed)
  const first = step === 1
  return (
    <div className="labGrid">
      <div className="canvas pond">
        <svg
          viewBox="0 0 600 315"
          role="img"
          aria-label="120 ikan di kolam, ikan oranye bertanda, ikan yang tertangkap dilingkari"
        >
          {counts.map((count, i) => (
            <g key={i} transform={`translate(${20 + (i % 15) * 40},${20 + Math.floor(i / 15) * 39})`}>
              {!first && count > 0 && (
                <circle
                  className="samplePoint"
                  r="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={Math.min(3, count)}
                />
              )}
              <g fill={marked.has(i) ? 'var(--orange)' : 'var(--muted)'}>
                <path d="M-13 -6L-6 -1Q3 -12 14 0Q3 12 -6 1L-13 6Z" />
                <circle cx="7" cy="-1" r="1.3" fill="var(--paper)" />
              </g>
              <title>
                Ikan {i + 1}
                {marked.has(i) ? ' bertanda' : ''}
                {first ? '' : ' · tertangkap ' + count + ' kali'}
              </title>
            </g>
          ))}
        </svg>
        <p>
          Ikan oranye bertanda. Lingkaran menunjukkan ikan yang tertangkap lagi. Setiap ikan dilepas
          setelah dihitung sehingga bisa terpilih berkali-kali.
        </p>
        <Metrics
          items={{
            'Ditandai (t)': t,
            'Tangkapan (n)': first ? '—' : n,
            'Bertanda (s)': first ? '—' : s,
            'Asli (N)': 120,
          }}
        />
      </div>
      <div className="controls">
        <h2>Tangkap dan tandai</h2>
        <div className="tabs">
          {['Direct', 'Inverse'].map((l, i) => (
            <button
              key={i}
              className={i === +inverse ? 'active' : ''}
              onClick={() => {
                mode(!!i)
                change(i ? 10 : 30)
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <Slider label="Ikan bertanda (t)" min={5} max={90} value={t} set={tag} />
        <Slider
          label={inverse ? 'Target bertanda (s)' : 'Jumlah tangkapan (n)'}
          min={1}
          max={inverse ? 30 : 120}
          value={goal}
          set={change}
        />
        <div className="actions">
          <button
            className="btn alt"
            onClick={() => {
              set(seed + 1)
              go(1)
            }}
          >
            Tandai
          </button>
          <button
            className="btn"
            onClick={() => {
              if (!first) set(seed + 1)
              go(2)
            }}
          >
            Tangkap lagi
          </button>
        </div>
        {first ? (
          <p>Biarkan ikan bercampur, lalu tekan Tangkap lagi.</p>
        ) : s ? (
          <>
            <MathText display>
              {'\\hat N=\\frac{' + t + '\\times ' + n + '}{' + s + '}=' + fmt(estimate, 2)}
            </MathText>
            <p>
              Estimasi {fmt(estimate, 2)} ± {fmt(bound, 2)} ekor, dengan B ≈ 2 SE.{' '}
              {s < 10 && 'Jumlah bertanda kecil, sehingga hasilnya mudah berubah.'}
            </p>
          </>
        ) : (
          <p>
            Tidak ada tangkapan bertanda. Penduga tidak terdefinisi. Tambah jumlah tanda atau tangkapan.
          </p>
        )}
      </div>
    </div>
  )
}
function Survey() {
  const [a, setA] = useState(90),
    [b, setB] = useState(40)
  const pct = (100 * a) / (a + b)
  return (
    <div className="labGrid">
      <div className="canvas">
        <h2>Apakah kamu naik bus ke kampus?</h2>
        {[a, b].map((n, j) => (
          <div key={j}>
            <p>
              {j ? 'Tidak' : 'Ya'} · {n} dari 100 merespons
            </p>
            <div className="people">
              {range(100).map((i) => (
                <i
                  key={i}
                  style={{ background: i < n ? (j ? '#439679' : 'var(--orange)') : 'var(--rule)' }}
                />
              ))}
            </div>
          </div>
        ))}
        <Metrics
          items={{
            'Proporsi asli': '50%',
            'Hasil survei': fmt(pct, 1) + '%',
            Selisih: fmt(pct - 50, 1) + ' poin %',
          }}
        />
      </div>
      <div className="controls">
        <h2>Bias nonrespons</h2>
        <Slider label="Respons pengguna bus (%)" value={a} max={100} set={setA} />
        <Slider label="Respons nonpengguna (%)" value={b} max={100} set={setB} />
        <p>
          Dari 200 mahasiswa, separuh menggunakan bus. Yang merespons ada {a + b} orang. Proporsi yang
          menggunakan bus di antara responden menjadi {a}/{a + b} = {fmt(pct, 1)}%.
        </p>
        <p>Samakan kedua tingkat respons. Apa yang terjadi dengan selisihnya?</p>
      </div>
    </div>
  )
}
