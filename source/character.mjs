import { ball, box, join3, lathe, mat, pill, ring, rod } from './kit.mjs'
import { moves, states, once, things } from './own.mjs'
const PI = Math.PI
export default {
  name: 'Little Ghost', description: 'A small ghost who would rather help than haunt, with will-o\'-the-wisps as subagents.', moves, states, once, things,
  view: { zoom: 0.93, x: 0, y: 0 }, sounds: { ask: [[659, 0, 988], [659, 0.3, 988]], done: [[659, 0], [831, 0.12], [988, 0.24], [1319, 0.38]], 'oh-no': [[587, 0, 415], [440, 0.26, 233]] }, tone: 0.2,
  measures: {
    headY: 1.24, top: 1.5, front: 0.44, bob: 0.035, keepHead: true, face: { at: [0, 0.8, 0], eye: [0.15, 0.045, 0.375, 0.098], smile: [0, -0.095, 0.415], mouth: [0, -0.13, 0.395], cheek: [0.26, -0.07, 0.315, 0.65], cheekColor: '#ffb3c7' },
    shoulder: [0.36, 0.56, 0.1], rest: [0.56, 0.42, 0.22], arm: 0.22, hand: 0.1, limb: 0.075, limbColor: '#f4f1ff', foot: null
  },
  helperMeasures: { headY: 1.06, top: 1.55, front: 0.44, face: { at: [0, 0.62, 0], eye: [0.135, 0.045, 0.4, 0.092], smile: [0, -0.09, 0.44], mouth: [0, -0.12, 0.42], cheek: [0.225, -0.07, 0.372, 0.5], cheekColor: '#ffb08a' }, shoulder: [0.36, 0.46, 0.12], rest: [0.55, 0.36, 0.24], limbColor: '#fff2c2' },
  shape({ o, put, chain, helper, D, status, type }) {
    const sheet = helper ? type : mat('Sheet', '#f4f1ff')
    put('Shape', o.Body)
    if (helper) {
      put('Flame', o.Shape, lathe([[0, 0.16], [0.16, 0.17], [0.32, 0.26], [0.405, 0.42], [0.41, 0.58], [0.355, 0.76], [0.26, 0.92], [0.17, 1.05], [0.1, 1.12], [0, 1.15]]), sheet)
      put('Core', o.Shape, ball(1, 26, 16), mat('Core', '#fff2c2'), [0, 0.53, 0.235], [0, 0, 0], [0.28, 0.28, 0.205])
      for (const [n, d] of [['L', -1], ['R', 1]]) put(`Lick${n}`, o.Shape, lathe([[0, -0.1], [0.09, -0.06], [0.1, 0.02], [0.06, 0.14], [0, 0.26]], 14), sheet, [d * 0.33, 0.72, -0.04], [0, 0, -d * 0.35])
      chain('Wisp', o.Head, [[0, -0.06, 0], [0.02, 0.12, 0], [-0.03, 0.28, 0], [0.04, 0.46, 0]], s => 0.17 * (1 - s) + 0.03, 3, sheet)
      put('Bow', o.Shape, ball(0.05), status, [0, 0.25, 0.36])
    } else {
      put('Sheet', o.Shape, lathe([[0, 0.28], [0.3, 0.28], [0.43, 0.24], [0.46, 0.27], [0.435, 0.42], [0.41, 0.6], [0.41, 0.82], [0.385, 0.98], [0.32, 1.12], [0.21, 1.22], [0.1, 1.255], [0, 1.26]], 32), sheet)
      // The hem turns round, which looks as if it waves.
      put('Hem', o.Shape, join3([...Array(8)].map((_, i) => [ball(1, 14, 10), [Math.cos(i * PI / 4) * 0.345, 0.25, Math.sin(i * PI / 4) * 0.345], [0, -i * PI / 4, 0], [0.125, 0.13, 0.14]])), sheet)
      chain('Wisp', o.Head, [[0, -0.06, 0], [0.02, 0.07, 0], [0.09, 0.17, 0], [0.19, 0.18, 0]], s => 0.105 * (1 - s) + 0.035, 3, sheet)
      put('Bow', o.Body, join3([[ball(1, 14, 10), [-0.12, 0, 0], [0, -0.25, 0.25], [0.105, 0.085, 0.05]], [ball(1, 14, 10), [0.12, 0, 0], [0, 0.25, -0.25], [0.105, 0.085, 0.05]], [ball(0.05), [0, 0, 0.03]]]), status, [0, 0.5, 0.435])
    }
    return {
      chains: [{ name: 'Wisp', pose: p => [0, 1, 2].map(i => [0, 0, (helper ? 0.22 : 0.08) * Math.sin(p.u * PI * 2 * Math.max(1, Math.round((p.len ?? 4) / 1.4)) - i * 1.1)]) }], springs: [{ chain: 'Wisp', on: 'head', tip: [0, 0.35, 0], dir: [0, 1, 0], gain: 1.8 }],
      extra: (p, add) => {
        const v = 1 - (p.gone ?? 0), s = v < 0.04 ? 0 : v; add('Shape.scale', [s, s, s]); const w = Math.max(0, 1 - (p.gone ?? 0) * 4); add('Wisp.scale', [w, w, w]); if (helper) { const f = Math.sin(p.u * PI * 8); add('LickL.scale', [1, 1 + 0.2 * f, 1]); add('LickR.scale', [1, 1 - 0.2 * f, 1]) } else { const a = p.u * PI / 4 * (p.hem ?? 2); add('Hem.quaternion', [0, Math.sin(a / 2), 0, Math.cos(a / 2)]) }
      }
    }
  }
}
