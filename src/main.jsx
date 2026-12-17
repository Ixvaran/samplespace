import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Sun, Moon, ChartNoAxesColumn } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/source-serif-4/standard.css'
import '@fontsource-variable/source-serif-4/standard-italic.css'
import '@fontsource/caveat/latin-600.css'
import 'katex/dist/katex.min.css'
import './style.css'
import { Home, Progress } from './Home'
import { useStored } from './ui'
import { Course, Sheet } from './Course'
import { Bank, Session, Setup, questions, Predictions } from './Practice'
import { Lab } from './Lab'

const nav = {
  '': 'Persiapan UAS',
  prediksi: 'Prediksi UAS',
  materi: 'Materi',
  lab: 'Lab Sampling',
  bank: 'Bank Soal',
  cheat: 'Cheat Sheet',
}
function Header({ page }) {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const next = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('ss.theme', next)
    } catch {}
  }, [dark])
  return (
    <header>
      <div className="wrap top">
        <a className="brand" href="#">
          <span aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          Samplespace
        </a>
        <nav>
          {Object.entries(nav).map(([url, label]) => (
            <a
              key={url}
              href={'#' + url}
              aria-current={
                url === page || (url === 'bank' && ['latihan', 'soal', 'simulasi'].includes(page))
                  ? 'page'
                  : undefined
              }
            >
              <span className="fullNav">{label}</span>
              <span className="shortNav">
                {
                  {
                    '': 'UAS',
                    prediksi: 'Prediksi',
                    materi: 'Materi',
                    lab: 'Lab',
                    bank: 'Soal',
                    cheat: 'Cheat Sheet',
                  }[url]
                }
              </span>
            </a>
          ))}
        </nav>
        <div className="tools">
          <button aria-label={dark ? 'Mode terang' : 'Mode gelap'} onClick={() => setDark(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <a aria-label="Progres belajar" href="#progres">
            <ChartNoAxesColumn size={19} />
          </a>
        </div>
      </div>
    </header>
  )
}
function App() {
  const [route, setRoute] = useState(location.hash.slice(1))
  const [done, setDone] = useStored('done', [])
  const [results, setResults] = useStored('results', {})
  useEffect(() => {
    const move = () => {
      setRoute(location.hash.slice(1))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', move)
    return () => window.removeEventListener('hashchange', move)
  }, [])
  const [page, id] = route.split('/')
  const screens = {
    prediksi: <Predictions results={results} />,
    materi: <Course id={id} done={done} setDone={setDone} />,
    lab: <Lab id={id} />,
    cheat: <Sheet />,
    bank: <Bank id={id} results={results} />,
    simulasi: <Setup id={id} />,
    progres: <Progress done={done} results={results} questions={questions} />,
    latihan: <Session id={id} results={results} setResults={setResults} />,
    soal: <Session single id={id} results={results} setResults={setResults} />,
  }
  return (
    <>
      <Header page={page} />
      <main key={route} className="wrap">
        {screens[page] ?? <Home done={done} results={results} />}
      </main>
      <footer className="wrap">
        Samplespace <span>Metode Sampling · Statistika</span>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
