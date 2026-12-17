import React, { useState } from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  FlaskConical,
} from 'lucide-react'
import { basics } from './basics'
import { priority } from './priority'
import { exams } from './exams'
import { titles, chapter, focus } from './model'
import { Back, Link, MathText, Select, useStored } from './ui'
const lessons = [...basics, ...priority]
const formulas = lessons
  .flatMap((m) => m.sections.map((s, i) => ({ ...s, id: m.id, key: m.id + i })))
  .filter((s) => s.formula)
function BookmarkBtn({ item }) {
  const [saved, set] = useStored('saved', [])
  const on = saved.includes(item)
  return (
    <button
      className="more"
      aria-pressed={on}
      onClick={() => set(on ? saved.filter((k) => k !== item) : [...saved, item])}
    >
      <Bookmark size={17} fill={on ? 'currentColor' : 'none'} />
      {on ? 'Tersimpan di Cheat Sheet' : 'Simpan ke Cheat Sheet'}
    </button>
  )
}
export function Course({ id, done, setDone }) {
  const lesson = lessons.find((m) => m.id === id)
  const [index, go] = useStored('where.' + id, 0)
  const [find, setFind] = useState('')
  const [section, setSection] = useState('all')
  if (!lesson) {
    const list = Object.keys(titles)
      .map((k) => lessons.find((m) => m.id === k))
      .filter(
        (m) =>
          (section === 'all' || (section === 'focus' ? focus.includes(m.id) : !done.includes(m.id))) &&
          [titles[m.id], m.summary, ...m.sections.map((s) => s.title)]
            .join(' ')
            .toLowerCase()
            .includes(find.toLowerCase()),
      )
    return (
      <div className="page">
        <Back />
        <h1>Materi kuliah</h1>
        <p className="lead">
          Metode Sampling · Semester 3. Pelajari cara memilih metode, menghitung estimasi, dan
          menjelaskan hasilnya.
        </p>
        <div className="filters">
          <input
            type="search"
            placeholder="Cari materi, misalnya alokasi atau PPS"
            aria-label="Cari materi"
            value={find}
            onChange={(e) => setFind(e.target.value)}
          />
          <Select
            label="Daftar"
            items={{ all: 'Semua materi', focus: 'Fokus UAS', todo: 'Belum selesai' }}
            value={section}
            onChange={setSection}
          />
        </div>
        {list.map((m) => (
          <a key={m.id} href={'#materi/' + m.id} className="row courseRow">
            <span className="label">{chapter(m.id)}</span>
            <div>
              <h3>{titles[m.id]}</h3>
              <small>
                {m.sections.length} bagian · {m.summary}
              </small>
            </div>
            {done.includes(m.id) && <CheckCircle2 color="var(--good)" />}
            <ArrowRight />
          </a>
        ))}
        {!list.length && <p>Tidak ada materi untuk filter ini.</p>}
      </div>
    )
  }
  const { sections, summary, source } = lesson
  const s = sections[index]
  const move = (i) => {
    go(i)
    window.scrollTo(0, 0)
  }
  const complete = done.includes(id)
  return (
    <div className="page">
      <Back to="materi">Semua materi</Back>
      <div className="label">{chapter(id)}</div>
      <h1 className="topic">{titles[id]}</h1>
      <p className="lead">
        <MathText>{summary}</MathText>
      </p>
      <div className="reader">
        <aside>
          <div className="label">
            Bagian {index + 1} / {sections.length}
          </div>
          <progress value={index + 1} max={sections.length} />
          <div className="parts">
            {sections.map((part, i) => (
              <button key={i} aria-current={i === index ? 'step' : undefined} onClick={() => move(i)}>
                <span>{i + 1}</span>
                {part.title}
              </button>
            ))}
          </div>
          <a className="more" href={'#lab/' + id}>
            <FlaskConical size={18} />
            Buka simulasi
          </a>
        </aside>
        <article key={index}>
          <h2>{s.title}</h2>
          <p className="prose">
            <MathText>{s.body}</MathText>
          </p>
          {s.formula && (
            <>
              <MathText display>{s.formula}</MathText>
              <BookmarkBtn key={id + index} item={id + index} />
            </>
          )}
          {s.symbols && (
            <p className="prose">
              <MathText>{s.symbols}</MathText>
            </p>
          )}
          {s.derivation && (
            <details>
              <summary>Penurunan dan dasar matematis</summary>
              <p className="prose">
                <MathText>{s.derivation}</MathText>
              </p>
            </details>
          )}
          {s.example && (
            <>
              <h3>Contoh dan interpretasi</h3>
              <p className="prose">
                <MathText>{s.example}</MathText>
              </p>
            </>
          )}
          {s.pitfall && (
            <div className="notice">
              <b>Perhatikan</b>
              <p className="prose">
                <MathText>{s.pitfall}</MathText>
              </p>
            </div>
          )}
          <div className="actions">
            {index > 0 && (
              <button className="btn alt" onClick={() => move(index - 1)}>
                <ChevronLeft size={18} />
                Sebelumnya
              </button>
            )}
            {index < sections.length - 1 ? (
              <button className="btn" onClick={() => move(index + 1)}>
                Selanjutnya
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                className="btn"
                onClick={() => setDone(complete ? done.filter((k) => k !== id) : [...done, id])}
              >
                <Check size={18} />
                {complete ? 'Selesai · Batalkan' : 'Tandai selesai'}
              </button>
            )}
            {exams.some((q) => q.topic === id) && (
              <Link alt to={'bank/' + id}>
                Latihan UAS
              </Link>
            )}
          </div>
          <p className="small">Sumber · {source}</p>
        </article>
      </div>
    </div>
  )
}
export function Sheet() {
  const [saved, set] = useStored('saved', [])
  const [notes, edit] = useStored('notes', ['', ''])
  const [mode, setMode] = useState('all')
  const [topic, setTopic] = useState('')
  const [query, search] = useState('')
  const list = formulas.filter(
    (s) =>
      (mode === 'all' || saved.includes(s.key)) &&
      (!topic || topic === s.id) &&
      [titles[s.id], s.title, s.body, s.symbols].join(' ').toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <div className="page">
      <Back />
      <h1>Cheat Sheet</h1>
      <p className="lead">
        Pilih rumus dan susun catatan untuk disalin tangan ke satu lembar A4 bolak-balik. Kumpulkan
        lembar itu bersama jawaban UAS.
      </p>
      <div className="tabs">
        <button className={mode === 'all' ? 'active' : ''} onClick={() => setMode('all')}>
          Daftar rumus
        </button>
        <button
          className={mode === 'mine' ? 'active' : ''}
          onClick={() => {
            setMode('mine')
            search('')
            setTopic('')
          }}
        >
          Pilihanku ({saved.length})
        </button>
      </div>
      {mode === 'mine' && (
        <div className="split">
          {notes.map((n, i) => (
            <label key={i}>
              Sisi {i ? 'belakang' : 'depan'}
              <textarea
                rows={5}
                placeholder={
                  i ? 'Contoh, asumsi, dan interpretasi' : 'Panduan memilih metode dan notasi'
                }
                value={n}
                onChange={(e) => edit(notes.map((v, j) => (i === j ? e.target.value : v)))}
              />
            </label>
          ))}
        </div>
      )}
      <div className="filters">
        <input
          type="search"
          placeholder="Cari rumus atau konsep"
          aria-label="Cari rumus"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <Select
          value={topic}
          label="Topik"
          onChange={setTopic}
          items={{ '': 'Semua topik', ...titles }}
        />
      </div>
      {!list.length && (
        <p>Belum ada rumus di sini. Buka daftar rumus dan tekan ikon penanda untuk menyimpan.</p>
      )}
      <div className="formulas">
        {list.map((s) => {
          const on = saved.includes(s.key)
          return (
            <section className="panel" key={s.key}>
              <div className="sectionTitle">
                <a className="label" href={'#materi/' + s.id}>
                  {titles[s.id]}
                </a>
                <button
                  className="more"
                  aria-pressed={on}
                  aria-label={(on ? 'Hapus ' : 'Simpan ') + s.title}
                  onClick={() => set(on ? saved.filter((v) => v !== s.key) : [...saved, s.key])}
                >
                  <Bookmark size={22} fill={on ? 'currentColor' : 'none'} />
                </button>
              </div>
              <h3>{s.title}</h3>
              <MathText display>{s.formula}</MathText>
              <details>
                <summary>Kapan dipakai dan arti simbol</summary>
                <p className="prose">
                  <MathText>{s.body}</MathText>
                </p>
                <p className="prose">
                  <MathText>{s.symbols}</MathText>
                </p>
              </details>
            </section>
          )
        })}
      </div>
    </div>
  )
}
