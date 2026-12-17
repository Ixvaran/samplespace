import React from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  NotebookPen,
  ChartNoAxesColumn,
  BookOpen,
  Calculator,
} from 'lucide-react'
import { Globe, Art } from './Art'
import { titles, chapter, focus } from './model'
import { Back, Link } from './ui'

export function Home({ done, results }) {
  const retry = Object.values(results).filter((x) => !x).length
  return (
    <>
      <section className="hero">
        <div className="intro">
          <h1>
            Persiapan UAS
            <br />
            <em>Metode Sampling</em>
          </h1>
          <p>Kuasai konsep, jelajahi simulasi, dan uji pemahamanmu dengan soal UAS Bu Rita.</p>
          <div className="actions">
            <Link to="latihan">Mulai latihan</Link>
            <a className="btn alt" href="#simulasi">
              <Clock size={21} />
              Simulasi UAS
            </a>
          </div>
        </div>
        <Globe />
      </section>
      <div className="sectionTitle">
        <h2>Fokus belajar</h2>
        <a className="more" href="#materi">
          Semua materi <ArrowUpRight size={20} />
        </a>
      </div>
      <section className="cards">
        {focus.map((id) => (
          <a className="card" key={id} href={'#materi/' + id}>
            <div className="art">
              <Art id={id} />
            </div>
            <div className="caption">
              <div className="label">
                {chapter(id)} {done.includes(id) && <CheckCircle2 size={16} />}
              </div>
              <h3>
                {titles[id]} <ArrowRight />
              </h3>
            </div>
          </a>
        ))}
      </section>
      <a className="predictionBanner" href="#prediksi">
        <div>
          <div className="label">Latihan 2026/2027</div>
          <h2>Prediksi soal UAS</h2>
          <p>Uji pilihan metode, perhitungan, dan interpretasi dengan 10 soal baru.</p>
        </div>
        <span className="btn">
          Buka prediksi <ArrowRight size={18} />
        </span>
      </a>
      <div className="split below">
        <section>
          <h2>Arahan Bu Rita</h2>
          <p>
            Pelajari juga materi sebelum UTS yang berkaitan. Saat membaca soal, tentukan metode sampling
            dan penduga yang sesuai. Perhatikan penggunaan variabel bantu serta cara menduga ukuran
            populasi.
          </p>
          <p>Latih cara menjelaskan konsep, menghitung, lalu menafsirkan hasilnya dalam konteks soal.</p>
          <a href="#cheat" className="row">
            <NotebookPen />
            Siapkan satu lembar A4 bolak-balik, ditulis tangan dan dikumpulkan bersama jawaban.
            <ArrowUpRight />
          </a>
          <div className="row">
            <Calculator />
            Bawa alat tulis dan kalkulator. Simpan HP dan buku di dalam tas.
          </div>
        </section>
        <section>
          <h2>Review UAS 2025</h2>
          <p>
            Bandingkan jawaban dengan catatan kakak asistensi dan coba latihan tambahan Bab 6, 9, dan 10.
          </p>
          <Link to="bank/asistensi" alt>
            Buka review
          </Link>
          <br />
          <h2>Progres belajar</h2>
          <p>{done.length} dari 10 materi selesai</p>
          <progress max="10" value={done.length} />
          <p>
            {Object.keys(results).length} soal dinilai · {retry} perlu diulang
          </p>
          <div className="actions">
            <Link to="progres" alt>
              Detail progres
            </Link>
            {retry > 0 && <Link to="latihan/ulang">Ulangi soal</Link>}
          </div>
        </section>
      </div>
    </>
  )
}

export function Progress({ done, results, questions }) {
  const attempts = questions.filter((q) => q.id in results)
  const retry = attempts.filter((q) => !results[q.id])
  return (
    <div className="page">
      <Back />
      <h1>Progres belajar</h1>
      <p className="lead">
        {done.length}/10 materi selesai · {attempts.length - retry.length} dari {attempts.length} jawaban
        dinilai benar. Progres tersimpan di browser ini.
      </p>
      <div className="split">
        <div>
          <h2>
            <BookOpen /> Materi
          </h2>
          {Object.entries(titles).map(([id, title]) => (
            <a className="row" href={'#materi/' + id} key={id}>
              {title}
              {done.includes(id) ? <CheckCircle2 /> : <ArrowRight />}
            </a>
          ))}
        </div>
        <div>
          <h2>
            <ChartNoAxesColumn /> Latihan per topik
          </h2>
          {attempts.length === 0 ? (
            <p>
              Setelah latihan, kamu bisa melihat nilai per topik dan mengulang jawaban yang keliru di
              sini.
            </p>
          ) : (
            Object.entries(titles).map(([id, t]) => {
              const rows = attempts.filter((q) => q.topic === id)
              return (
                !!rows.length && (
                  <p key={id}>
                    {t} ·{' '}
                    <strong>
                      {rows.filter((q) => results[q.id]).length}/{rows.length} benar
                    </strong>
                  </p>
                )
              )
            })
          )}
          {retry.length > 0 && (
            <>
              <h3>Catatan kesalahan</h3>
              {retry.map((q) => (
                <a className="row" href={'#soal/' + q.id} key={q.id}>
                  {q.year} · {q.title}
                  <ArrowRight />
                </a>
              ))}
            </>
          )}
          <br />
          <Link to={retry.length ? 'latihan/ulang' : 'latihan'}>
            {retry.length ? 'Ulangi soal' : 'Mulai latihan'}
          </Link>
        </div>
      </div>
    </div>
  )
}
