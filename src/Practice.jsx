import React, { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Clock, RotateCcw, Timer } from 'lucide-react'
import { exams } from './exams'
import { extra, reviewNotes } from './review'
import { read, save, titles, focus, sample, fmt } from './model'
import { Back, Select, MathText, Link } from './ui'

import papers from './localPapers.js'
import { predictions } from './predictions'
const forecast = predictions.map((q) => ({
  ...q,
  year: '2026/2027',
  forecast: true,
  id: 'p26-' + q.number,
}))
export const questions = [...exams, ...extra]
  .map((q, i) => ({
    ...q,
    assist: i >= exams.length,
    id: (i >= exams.length ? 'a' : 'u') + q.page + '-' + q.number.replaceAll(' ', ''),
  }))
  .concat(forecast)
const originals = questions.filter((q) => !q.assist && !q.forecast).sort((a, b) => a.page - b.page)
const years = [...new Set(originals.map((q) => q.year))]
const options = (items) => Object.fromEntries(items.map((v) => [v, v]))
const topics = Object.fromEntries(
  Object.entries(titles).filter(([k]) => questions.some((q) => q.topic === k)),
)
const source = (q) =>
  q.forecast
    ? 'Prediksi Samplespace'
    : q.assist
      ? 'Latihan asistensi'
      : q.solo
        ? 'Rita Rahmawati'
        : 'Rita Rahmawati dkk.'
function Review() {
  return (
    <section>
      <h2>Review UAS 2025</h2>
      <p>
        Catatan dari PDF kakak asistensi. Latihan tambahan di sini terpisah dari arsip dan simulasi Bu
        Rita.
      </p>
      {reviewNotes.map((n) => (
        <details key={n.title}>
          <summary>
            {n.title} · hlm. {n.pages}
          </summary>
          <p className="prose">
            <MathText>{n.body}</MathText>
          </p>
        </details>
      ))}
    </section>
  )
}
export function Bank({ id, results }) {
  const [year, setYear] = useState('')
  const [topic, setTopic] = useState(topics[id] ? id : '')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const assist = id === 'asistensi'
  const rows = (assist ? questions.filter((q) => q.assist) : originals).filter(
    (q) =>
      (!year || year === q.year) &&
      (!topic || topic === q.topic) &&
      (!status ||
        (status === 'solo'
          ? q.solo
          : status === 'wrong'
            ? results[q.id] === false
            : !(q.id in results))) &&
      (q.prompt + q.title + titles[q.topic]).toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <div className="page">
      <Back />
      <h1>Bank soal</h1>
      <p className="lead">
        Soal UAS dari {years.length} naskah yang mencantumkan Bu Rita Rahmawati sebagai pengampu.
        Beberapa soal dipecah per bagian agar mudah dilatih.
      </p>
      <div className="tabs">
        <a href="#prediksi">Prediksi UAS</a>
        <a className={!assist ? 'active' : ''} href="#bank">
          Arsip Bu Rita
        </a>
        <a className={assist ? 'active' : ''} href="#bank/asistensi">
          Review & latihan asistensi
        </a>
      </div>
      {assist && <Review />}
      <div className="filters">
        <input
          type="search"
          placeholder="Cari soal atau kata kunci"
          aria-label="Cari soal"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {!assist && (
          <Select
            label="Tahun"
            value={year}
            onChange={setYear}
            items={{ '': 'Semua tahun', ...options(years) }}
          />
        )}
        <Select
          label="Topik"
          value={topic}
          onChange={setTopic}
          items={{ '': 'Semua topik', ...topics }}
        />
        <Select
          label="Filter"
          value={status}
          onChange={setStatus}
          items={{
            '': 'Semua soal',
            new: 'Belum dinilai',
            wrong: 'Perlu diulang',
            ...(!assist && { solo: 'Bu Rita sendiri' }),
          }}
        />
      </div>
      <div className="sectionTitle">
        <h2>{rows.length} soal</h2>
        {!assist && (
          <a href="#simulasi" className="more">
            <Timer size={18} />
            Simulasi UAS
          </a>
        )}
      </div>
      {rows.map((q) => (
        <a href={'#soal/' + q.id} className="row questionRow" key={q.id}>
          <span>
            {q.year} · {q.number}
          </span>
          <div>
            <strong>{q.title}</strong>
            <small>
              {titles[q.topic]} · {source(q)}
            </small>
          </div>
          {q.id in results &&
            (results[q.id] ? (
              <CheckCircle2 color="var(--good)" size={19} />
            ) : (
              <RotateCcw color="var(--link)" size={18} />
            ))}
          <ArrowRight size={20} />
        </a>
      ))}
      {!rows.length && <p>Tidak ada soal yang sesuai. Coba ubah filter atau kata kunci.</p>}
    </div>
  )
}
const activeKey = 'timed-v1'
function timedList(year) {
  if (year === 'prediction') return forecast
  return year
    ? originals.filter((q) => q.year === year)
    : ['ratio', 'population', 'two', 'strata', 'cluster'].flatMap((t) =>
        originals.filter((q) => q.topic === t).slice(0, 2),
      )
}
export function Setup({ id }) {
  const [year, setYear] = useState(id === 'prediksi' ? 'prediction' : years[0])
  const [mins, setMins] = useState(100)
  const active = read(activeKey, null)
  const previous = read('lastExam', null)
  const list = timedList(year)
  function start() {
    save(activeKey, { ids: list.map((q) => q.id), end: Date.now() + mins * 60000, values: {}, pos: 0 })
    location.hash = 'latihan/ujian'
  }
  return (
    <div className="page narrow">
      <Back />
      <h1>Simulasi UAS</h1>
      <p className="lead">
        Pilih naskah Bu Rita, latihan lintas tahun, atau paket prediksi. Siapkan kalkulator, alat tulis,
        dan satu lembar A4 bolak-balik tulisan tangan.
      </p>
      {active && (
        <div className="notice">
          <h3>
            {active.end > Date.now()
              ? 'Ada simulasi yang masih berjalan'
              : 'Waktu simulasi sebelumnya habis'}
          </h3>
          <p>Membuka simulasi baru akan mengganti sesi ini.</p>
          <Link to="latihan/ujian">Buka sesi</Link>
        </div>
      )}
      {previous && (
        <div className="row">
          <Link to="latihan/hasil" alt>
            Hasil simulasi terakhir
          </Link>
        </div>
      )}
      <div className="panel form">
        <label>
          Naskah UAS
          <Select
            label="Naskah UAS"
            items={{ ...options(years), '': 'Campuran lintas tahun', prediction: 'Prediksi 2026/2027' }}
            value={year}
            onChange={(v) => {
              setYear(v)
              setMins(
                ['2024/2025', '2018/2019', '2017/2018', '2016/2017', '2015/2016', '2014/2015'].includes(
                  v,
                )
                  ? 90
                  : 100,
              )
            }}
          />
        </label>
        <label>
          Durasi dalam menit
          <input
            type="number"
            min={1}
            max={240}
            value={mins}
            onChange={(e) => setMins(e.target.value)}
          />
        </label>
        <p>
          {list.length} soal dan subsoal · Pembahasan terbuka setelah selesai. Nilai angka dan pilihan
          ganda dihitung otomatis. Cocokkan uraian dengan pembahasan untuk menilai sendiri.
        </p>
        <button
          className="btn"
          disabled={!(Number.isInteger(+mins) && mins >= 1 && mins <= 240)}
          onClick={start}
        >
          <Clock size={19} />
          Mulai simulasi
        </button>
      </div>
    </div>
  )
}
function quick(results) {
  const sorted = (t) => {
    const bank = originals.filter((q) => q.topic === t)
    return sample(bank, bank.length).sort(
      (a, b) =>
        (results[a.id] === false ? -1 : results[a.id] ? 1 : 0) -
          (results[b.id] === false ? -1 : results[b.id] ? 1 : 0) || a.page - b.page,
    )
  }
  return [...focus, 'strata', 'cluster'].map((t) => sorted(t)[0]).filter(Boolean)
}
const filled = (v) => v != null && String(v).trim() !== ''
const numeric = (v) => Number(String(v).trim().replace(',', '.'))
function grade(q, v) {
  if (q.answer == null) return undefined
  if (!filled(v)) return false
  if (q.options) return q.answer === v
  return Math.abs(numeric(v) - q.answer) <= (q.tolerance ?? 0.001) + 1e-10
}
function Entry({ q, value, set }) {
  if (q.options)
    return (
      <div className="choices">
        {q.options.map((opt, i) => (
          <label className={value === i ? 'chosen' : ''} key={i}>
            <input type="radio" name="choice" checked={value === i} onChange={() => set(i)} />
            <b>{'ABCDE'[i]}</b>
            <MathText>{opt}</MathText>
          </label>
        ))}
      </div>
    )
  if (q.answer == null)
    return (
      <textarea
        rows={5}
        value={value ?? ''}
        aria-label="Jawaban uraian"
        placeholder="Tulis penalaran dan hasilmu di sini, atau kerjakan di kertas."
        onChange={(e) => set(e.target.value)}
      />
    )
  return (
    <label className="numeric">
      Jawaban {q.unit && '(' + q.unit + ')'}
      <input
        inputMode="decimal"
        placeholder="Angka tanpa pemisah ribuan"
        value={value ?? ''}
        onChange={(e) => set(e.target.value)}
      />
    </label>
  )
}
function Solution({ q, v, mark, onMark }) {
  const essay = q.answer == null
  return (
    <div className="solution" aria-live="polite">
      <div className="notice">
        <strong>{mark == null ? 'Nilai jawaban uraianmu' : mark ? 'Benar' : 'Perlu diulang'}</strong>
        <p>Jawabanmu · {filled(v) ? (q.options ? q.options[v] : v) : 'Belum diisi'}</p>
        {!essay && (
          <b>
            Jawaban acuan · {q.options ? q.options[q.answer] : fmt(q.answer, 6) + ' ' + (q.unit ?? '')}
          </b>
        )}
      </div>
      <h3>Pembahasan langkah demi langkah</h3>
      {!essay && !q.options && (
        <p className="small">
          Koreksi otomatis hanya menilai angka yang diminta. Cocokkan langkah dan interpretasimu dengan
          uraian berikut.
        </p>
      )}
      <ol>
        {q.steps.map((s, i) => (
          <li key={i}>
            <MathText>{s}</MathText>
          </li>
        ))}
      </ol>
      {q.forecast && (
        <div className="notice">
          <strong>Dasar prediksi</strong>
          <p>{q.reason}</p>
        </div>
      )}
      {essay && (
        <div className="actions">
          <button className={'btn ' + (mark === false ? '' : 'alt')} onClick={() => onMark(false)}>
            Perlu diulang
          </button>
          <button className={'btn ' + (mark === true ? '' : 'alt')} onClick={() => onMark(true)}>
            Sudah sesuai
          </button>
        </div>
      )}
      <p>
        <a href={'#materi/' + q.topic} className="more">
          Pelajari {titles[q.topic]} <ArrowRight size={17} />
        </a>
      </p>
    </div>
  )
}
export function Session({ id, single, results, setResults }) {
  const past = !single && id === 'hasil'
  const timed = !single && (id === 'ujian' || past)
  const [initial] = useState(() => (timed ? read(past ? 'lastExam' : activeKey, null) : null))
  const [list] = useState(() =>
    timed
      ? (initial?.ids ?? []).map((key) => questions.find((q) => q.id === key)).filter(Boolean)
      : single
        ? questions.filter((q) => q.id === id)
        : id === 'ulang'
          ? questions.filter((q) => results[q.id] === false)
          : id === 'prediksi'
            ? forecast
            : quick(results),
  )
  const [pos, to] = useState(initial?.pos || 0)
  const [values, write] = useState(initial?.values || {})
  const [marks, mark] = useState(initial?.marks ?? {})
  const [stage, setStage] = useState(past ? 'summary' : 'answer')
  const [left, tick] = useState(() =>
    initial ? Math.max(0, Math.ceil((initial.end - Date.now()) / 1000)) : 0,
  )
  const q = list[pos],
    v = values[q?.id]
  const answered = list.filter((x) => filled(values[x.id])).length
  const score = Object.values(marks).filter(Boolean).length
  const assessed = list.filter((x) => marks[x.id] != null).length
  const navigate = (i) => {
    to(i)
    setStage(timed ? 'answer' : list[i].id in marks ? 'solution' : 'answer')
    window.scrollTo(0, 0)
  }
  const record = (next) => {
    mark((prev) => ({ ...prev, ...next }))
    setResults((prev) => ({
      ...prev,
      ...Object.fromEntries(Object.entries(next).filter(([, v]) => v != null)),
    }))
  }
  function finish() {
    if (timed) {
      record(Object.fromEntries(list.map((x) => [x.id, grade(x, values[x.id])])))
      save(activeKey, null)
    }
    setStage('summary')
    window.scrollTo(0, 0)
  }
  useEffect(() => {
    if (!initial) return
    if (stage === 'summary') save('lastExam', { ...initial, values, marks, pos: 0 })
    else save(activeKey, { ...initial, pos, values })
  }, [pos, values, marks, stage, initial])
  useEffect(() => {
    if (!initial || stage === 'summary') return
    const timer = setInterval(() => tick(Math.max(0, Math.ceil((initial.end - Date.now()) / 1000))), 500)
    return () => clearInterval(timer)
  }, [initial, stage])
  useEffect(() => {
    if (timed && initial && left === 0 && stage !== 'summary') finish()
  }, [left])
  if (!q)
    return (
      <div className="page">
        <Back />
        <h2>Tidak ada sesi aktif</h2>
        <br />
        <Link to={timed ? 'simulasi' : 'bank'}>{timed ? 'Siapkan simulasi' : 'Bank soal'}</Link>
      </div>
    )
  const origin = q.forecast ? 'prediksi' : q.assist ? 'bank/asistensi' : 'bank'
  const show = stage === 'solution'
  const valid = q.answer == null || (filled(v) && (q.options || Number.isFinite(numeric(v))))
  if (stage === 'summary')
    return (
      <div className="page narrow">
        <Back />
        <h1>Hasil {timed ? 'simulasi' : 'latihan'}</h1>
        <p className="lead">
          {score} benar dari {assessed} soal yang dinilai. {list.length - assessed} menunggu penilaian
          mandiri. Setiap bagian berbobot sama.
        </p>
        {list.map((x, i) => (
          <details key={x.id}>
            <summary>
              {i + 1}. {x.title} ·{' '}
              {marks[x.id] == null ? 'Nilai sendiri' : marks[x.id] ? 'Benar' : 'Ulangi'}
            </summary>
            <p className="prose">
              <MathText>{x.prompt}</MathText>
            </p>
            <Solution q={x} v={values[x.id]} mark={marks[x.id]} onMark={(m) => record({ [x.id]: m })} />
          </details>
        ))}
        <br />
        <div className="actions">
          <Link to="progres">Progres belajar</Link>
          {q.forecast && (
            <Link to="prediksi" alt>
              Prediksi UAS
            </Link>
          )}
          <Link to="bank" alt>
            Bank soal
          </Link>
        </div>
      </div>
    )
  return (
    <div className="page narrow">
      <Back to={origin}>{q.forecast ? 'Prediksi UAS' : 'Bank soal'}</Back>
      <div className="sectionTitle">
        <h2>
          {timed
            ? 'Simulasi UAS'
            : q.forecast
              ? 'Prediksi UAS'
              : single
                ? 'Latihan soal'
                : 'Latihan terarah'}
        </h2>
        {timed ? (
          <strong className="clock">
            <Clock size={19} /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </strong>
        ) : (
          !single && (
            <b>
              {pos + 1} / {list.length}
            </b>
          )
        )}
      </div>
      {!single && <progress max={list.length} value={timed ? answered : assessed} />}
      {timed && (
        <div className="gridNav">
          {list.map((x, i) => (
            <button
              className={i === pos ? 'active' : filled(values[x.id]) ? 'filled' : ''}
              key={x.id}
              onClick={() => navigate(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
      <section className="panel exam" key={q.id}>
        <div className="label">
          {q.year} · No. {q.number} · {source(q)}
        </div>
        <h2>{q.title}</h2>
        <p className="prose">
          <MathText>{q.prompt}</MathText>
        </p>
        {!q.assist && !q.forecast && papers['./papers/' + q.page + '.jpg'] && (
          <details>
            <summary>Lihat naskah asli · hlm. {q.page}</summary>
            <img
              className="paper"
              src={papers['./papers/' + q.page + '.jpg']}
              alt={'Halaman ' + q.page + ' UAS ' + q.year}
            />
          </details>
        )}
        {!timed && !show && (
          <details>
            <summary>Petunjuk</summary>
            <p>
              <MathText>{q.hint}</MathText>
            </p>
          </details>
        )}
        {show ? (
          <Solution q={q} v={v} mark={marks[q.id]} onMark={(m) => record({ [q.id]: m })} />
        ) : (
          <Entry q={q} value={v} set={(val) => write({ ...values, [q.id]: val })} />
        )}
        <div className="actions">
          {!show && !timed && (
            <button
              className="btn"
              disabled={!valid}
              onClick={() => {
                record({ [q.id]: q.answer == null ? undefined : grade(q, v) })
                setStage('solution')
              }}
            >
              {q.answer == null ? 'Buka pembahasan' : 'Cek jawaban'}
            </button>
          )}
          {show && (
            <button
              className="btn alt"
              onClick={() => {
                write({ ...values, [q.id]: '' })
                setStage('answer')
              }}
            >
              Coba lagi
            </button>
          )}
          {single && show && <Link to={origin}>Pilih soal lain</Link>}
          {timed && pos > 0 && (
            <button className="btn alt" onClick={() => navigate(pos - 1)}>
              Sebelumnya
            </button>
          )}
          {!single && (show || timed) && pos < list.length - 1 && (
            <button
              className="btn"
              disabled={!timed && marks[q.id] == null}
              onClick={() => navigate(pos + 1)}
            >
              Selanjutnya <ArrowRight size={18} />
            </button>
          )}
          {!single && !timed && show && pos === list.length - 1 && (
            <button className="btn" disabled={marks[q.id] == null} onClick={finish}>
              Lihat hasil
            </button>
          )}
          {timed && stage !== 'confirm' && (
            <button className="btn alt" onClick={() => setStage('confirm')}>
              Selesaikan
            </button>
          )}
        </div>
        {stage === 'confirm' && (
          <div className="notice">
            <p>
              {answered} dari {list.length} bagian terisi. Kumpulkan sekarang?
            </p>
            <div className="actions">
              <button className="btn" onClick={finish}>
                Kumpulkan
              </button>
              <button className="btn alt" onClick={() => setStage('answer')}>
                Kembali
              </button>
            </div>
          </div>
        )}
      </section>
      <p className="small">
        {q.forecast
          ? 'Soal latihan orisinal Samplespace. Format dan isi ujian sebenarnya dapat berbeda.'
          : q.assist
            ? 'Sumber latihan · Jawaban UAS 2025 dan Latihan Soal, hlm. ' + q.page
            : 'Diadaptasi dari naskah UAS. Pembahasan disusun untuk belajar mandiri dan bukan kunci resmi.'}
      </p>
    </div>
  )
}

export function Predictions({ results }) {
  const done = forecast.filter((q) => q.id in results)
  const patterns = ['two', 'cluster', 'strata', 'ratio', 'population', 'systematic']
  return (
    <div className="page">
      <Back />
      <h1>
        Prediksi UAS <em>2026/2027</em>
      </h1>
      <p className="lead">
        Latihan orisinal berdasarkan arahan Bu Rita, pola naskah terdahulu, dan review asistensi. Topik
        dan format ujian sesungguhnya bisa berbeda.
      </p>
      <div className="actions">
        <Link to="latihan/prediksi">Kerjakan 10 soal</Link>
        <Link alt to="simulasi/prediksi">
          Simulasi dengan timer
        </Link>
      </div>
      <div className="forecast">
        <section>
          <h2>Paket prediksi</h2>
          <p>
            {done.length} dari {forecast.length} dinilai · {done.filter((q) => results[q.id]).length}{' '}
            benar
          </p>
          <progress max={forecast.length} value={done.length} aria-label="Soal prediksi yang dinilai" />
          {forecast.map((q) => (
            <a key={q.id} href={'#soal/' + q.id} className="row questionRow">
              <span>{String(q.number).padStart(2, '0')}</span>
              <div>
                <strong>{q.title}</strong>
                <small>
                  {q.options ? 'Pilihan ganda' : q.answer != null ? 'Hitungan' : 'Uraian'} ·{' '}
                  {titles[q.topic]}
                </small>
              </div>
              {q.id in results &&
                (results[q.id] ? (
                  <CheckCircle2 color="var(--good)" />
                ) : (
                  <RotateCcw color="var(--link)" />
                ))}
              <ArrowRight />
            </a>
          ))}
        </section>
        <aside className="panel">
          <h3>Dasar pemilihan soal</h3>
          <p>
            Bu Rita menekankan pemilihan metode dan penduga, variabel bantu, serta ukuran populasi. Latih
            juga cara menjelaskan arti hasil hitungan.
          </p>
          <p>
            Review asistensi membahas dua tahap pada UAS 2025 dan memberi latihan Bab 6, 9, serta 10.
            Karena itu, ketiganya mendapat porsi khusus.
          </p>
          <h3>Pola {years.length} naskah</h3>
          {patterns.map((t) => (
            <a key={t} className="row" href={'#bank/' + t}>
              <span>{titles[t]}</span>
              <b>
                {new Set(originals.filter((q) => q.topic === t).map((q) => q.year)).size} /{' '}
                {years.length}
              </b>
            </a>
          ))}
          <p className="small">
            Setiap tahun dihitung sekali per topik utama. Frekuensi ini menggambarkan arsip, bukan
            peluang keluar tahun ini. Klik topik untuk melihat sumbernya.
          </p>
          <a className="more" href="#bank/asistensi">
            Review asistensi <ArrowRight size={16} />
          </a>
        </aside>
      </div>
    </div>
  )
}
