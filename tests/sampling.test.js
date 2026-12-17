import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import katex from 'katex'
import { priority } from '../src/priority.js'
import { basics } from '../src/basics.js'
import { exams } from '../src/exams.js'
import { extra } from '../src/review.js'
import { titles, range, random } from '../src/model.js'
import { villages, draw, mean, estimates, catchFish, empirical } from '../src/stats.js'

test('All ten lessons have valid math', () => {
  const all = [...basics, ...priority]
  assert.deepEqual(all.map((m) => m.id).sort(), Object.keys(titles).sort())
  for (const m of all)
    for (const s of m.sections) {
      assert.ok(s.title && s.body)
      if (s.formula) katex.renderToString(s.formula, { throwOnError: true })
      for (const text of Object.values(s)) {
        if (!text) continue
        const parts = text.split('$')
        assert.equal(parts.length % 2, 1)
        for (let i = 1; i < parts.length; i += 2) katex.renderToString(parts[i], { throwOnError: true })
      }
    }
})
test('Original archive is restricted to papers crediting Rita, with isolated exercises', () => {
  assert.deepEqual(
    [...new Set(exams.map((q) => q.page))].sort((a, b) => a - b),
    [1, 2, 3, 4, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
  )
  assert.equal(exams.filter((q) => q.year === '2024/2025').length, 8)
  if (existsSync('src/papers'))
    for (const q of exams) assert.ok(existsSync('src/papers/' + q.page + '.jpg'))
  for (const list of [exams, extra]) {
    assert.equal(new Set(list.map((q) => q.page + '-' + q.number)).size, list.length)
    for (const q of list) {
      assert.ok(q.prompt && q.steps.length && titles[q.topic] && q.hint)
      if (q.options) assert.ok(q.options[q.answer])
      else if (q.answer != null) assert.ok(Number.isFinite(q.answer))
    }
  }
  assert.deepEqual(
    exams.filter((q) => q.page === 1).map((q) => q.answer),
    [1, 1, 1, 1, 2],
  )
})
test('Two stages draw k clusters, m unique households per cluster', () => {
  const pop = villages()
  for (const seed of range(30)) {
    const { points } = draw(pop, 'two', 4, 5, null, random(seed))
    assert.equal(new Set(points.map((p) => p.i)).size, 20)
    const groups = Object.groupBy(points, (p) => p.group)
    assert.deepEqual(
      Object.values(groups).map((g) => g.length),
      [5, 5, 5, 5],
    )
  }
})
test('All paths of a repeated systematic draw recover the population', () => {
  const pop = villages(),
    target = mean(pop.map((x) => x.y))
  const all = draw(pop, 'repeat', 6, 6, null, random(881))
  assert.equal(all.estimate, target)
  assert.equal(all.points.length, 192)
  const path = draw(pop, 'systematic', 12, 1, null, random(221)).points
  assert.equal(path.length, 16)
  assert.ok(path.every((p, i) => p.i === path[0].i + i * 12))
})
test('Stratified allocation respects sizes and stratum weights', () => {
  const pop = villages()
  for (const k of [6, 36, 180, 192])
    for (const allocation of ['prop', 'neyman', 'opt']) {
      const { points, estimate } = draw(pop, 'strata', k, 0, allocation, random(45))
      assert.equal(new Set(points).size, k)
      assert.equal(
        estimate,
        mean(range(3).map((h) => mean(points.filter((p) => p.h === h).map((p) => p.y)))),
      )
    }
})
test('Chapter 6 regression, difference, and ratio share a sample', () => {
  const actual = estimates([1, 2, 3, 4], [3, 5, 5, 7], 3)
  assert.deepEqual(
    actual.map((x) => x.estimate),
    [5, 6, 5.6, 5.5],
  )
  assert.equal(empirical([1, 2, 3], 2).se, 1)
})
test('Recapture stops on correct target, including zero recaptures', () => {
  const a = catchFish(120, 30, 8, true, 11)
  assert.equal(a.s, 8)
  assert.equal(a.estimate, (30 * a.n) / 8)
  const direct = range(50).map((i) => catchFish(120, 5, 1, false, i))
  assert.ok(direct.every((x) => x.n === 1))
  assert.ok(direct.some((x) => !x.s && Number.isNaN(x.estimate)))
})
