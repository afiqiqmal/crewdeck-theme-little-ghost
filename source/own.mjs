// What only the ghost does.
import { ball, box, INK, join3, lathe, ring, rod } from './kit.mjs'
const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs
const DARK = '#4b5563'
export const things = {
  lantern: () => [[rod(0.13, 0.05), DARK, [0, -0.36, 0]], [rod(0.1, 0.22), '#fde047', [0, -0.23, 0]], ...[0, 1, 2, 3].map(i => [rod(0.013, 0.24), DARK, [cos(i * PI / 2 + 0.78) * 0.115, -0.23, sin(i * PI / 2 + 0.78) * 0.115]]), [rod(0.13, 0.08, 0.05), DARK, [0, -0.08, 0]], [ring(0.05, 0.014), DARK, [0, 0, 0]]],
  glow: () => [[ball(0.1, 10, 8), '#fef9c3']],
  broom: () => [[rod(0.025, 0.8), '#c98645', [0, 0.1, 0]], [rod(0.17, 0.28, 0.06), '#fbbf24', [0, -0.4, 0]], [rod(0.07, 0.05), '#e23b3b', [0, -0.27, 0]]],
  dust1: () => [[ball(0.05, 8, 6), '#d6d3d1']], dust2: () => [[ball(0.05, 8, 6), '#d6d3d1']], dust3: () => [[ball(0.05, 8, 6), '#d6d3d1']],
  iron: () => [[ball(0.17, 18, 12), DARK, [0, 0.17, 0]], ...[0, 1, 2, 3].map(i => [ring(0.045, 0.016), '#9ca3af', [-0.2 - i * 0.075, 0.12 - i * 0.012, 0], [i % 2 ? PI / 2 : 0, 0, 0]])],
  tomb: () => [[box(0.52, 0.62, 0.16, 0.07), '#a8a29e', [0, 0.3, 0]], [box(0.24, 0.035, 0.02, 0.01), '#57534e', [0, 0.42, 0.08]], [box(0.16, 0.035, 0.02, 0.01), '#57534e', [0, 0.33, 0.08]], [ball(1, 14, 8), '#5cb544', [-0.24, 0.03, 0.1], [0, 0, 0], [0.13, 0.07, 0.08]], [ball(1, 14, 8), '#5cb544', [0.22, 0.02, 0.1], [0, 0, 0], [0.1, 0.05, 0.07]]],
  mound: () => [[ball(1, 26, 10), '#7c5a43', [0, 0, 0], [0, 0, 0], [0.62, 0.15, 0.36]]],
  mouse: () => [[ball(1, 16, 12), '#9ca3af', [0, 0.09, 0], [0, 0, 0], [0.15, 0.1, 0.09]], ...[-1, 1].map(s => [ball(1, 12, 8), '#f3a5a5', [0.07, 0.19, s * 0.055], [0, 0, 0], [0.055, 0.06, 0.025]]), [ball(0.022, 8, 6), INK, [0.15, 0.1, 0]], [ball(0.018, 8, 6), INK, [0.1, 0.13, 0.075]], [rod(0.011, 0.2), '#f3a5a5', [-0.22, 0.09, 0], [0, 0, 1.2]]],
  nightcap: () => [[lathe([[0.3, 0], [0.33, 0.04], [0.29, 0.09], [0.2, 0.22], [0.1, 0.36], [0, 0.42]], 22), '#60a5fa'], [ring(0.3, 0.05), '#ffffff', [0, 0.04, 0], [PI / 2, 0, 0]], [ball(0.075), '#ffffff', [0, 0.44, 0]]],
  bucket: () => [[lathe([[0, 0], [0.16, 0.02], [0.23, 0.12], [0.22, 0.24], [0.17, 0.3], [0, 0.28]], 20), '#f97316'], ...[-0.075, 0.075].map(x => [rod(0.04, 0.02, 0.04, 3), INK, [x, 0.18, 0.21], [PI / 2, 0, 0]]), [box(0.17, 0.04, 0.02, 0.01), INK, [0, 0.08, 0.205]], [ring(0.19, 0.014, PI), DARK, [0, 0.27, 0]], [ball(0.05, 10, 8), '#f472b6', [-0.07, 0.31, 0.04]], [ball(0.05, 10, 8), '#22c55e', [0.05, 0.32, 0.05]], [ball(0.045, 10, 8), '#3b82f6', [0.0, 0.33, -0.05]]],
  sweet: () => [[ball(0.075, 12, 8), '#f472b6'], ...[-1, 1].map(s => [rod(0.05, 0.08, 0.008, 8), '#f9a8d4', [s * 0.1, 0, 0], [0, 0, s * PI / 2]])],
  door: () => [[box(0.96, 1.5, 0.1, 0.03), '#8a5a32', [0, 0.75, 0]], [box(0.34, 0.5, 0.03, 0.02), '#a06f4d', [-0.21, 1.08, 0.045]], [box(0.34, 0.5, 0.03, 0.02), '#a06f4d', [0.21, 1.08, 0.045]], [box(0.34, 0.5, 0.03, 0.02), '#a06f4d', [-0.21, 0.42, 0.045]], [box(0.34, 0.5, 0.03, 0.02), '#a06f4d', [0.21, 0.42, 0.045]], [ball(0.05), '#fbbf24', [0.4, 0.74, 0.08]]]
}
export const once = ['Faint']
export function moves(D, { k, on, pop, blink, hop, wave, mod, jumpSq, breathe, puff, notes, zeds, spin, mix, clamp }) {
  const RL = [-D.rest[0], D.rest[1], D.rest[2]], RR = D.rest, f = D.front + 0.16, dy = D.face.at[1] - 0.8, T = D.top
  return {
    // Gone… and there again, much too near.
    Boo: [4, (t, u) => {
      const g = k(t, [0.2, 0], [0.7, 1, 'in'], [1.2, 1], [1.45, 0, 'snap']), a = k(t, [1.2, 0], [1.45, 1, 'snap'], [2.9, 1], [3.5, 0]), away = +(g > 0.96)
      return { gone: clamp(g), size: away ? 0.02 : 1, root: [0, -0.04 * a, 0.5 * a], sq: 0.1 * a * on(t, 1.3, 2.2, 0.1, 0.5), mouth: a, smile: 1.4, brow: [a, 0], eye: 1 + 0.2 * a, happy: +(t > 3 && t < 3.7), b: [0.012 * sin(t * 40) * on(t, 1.5, 2.6), 0, 0], hL: mix(RL, [-0.58, 1.02 + dy, 0.5], a), hR: mix(RR, [0.58, 1.02 + dy, 0.5], a), hem: 4 }
    }],
    // Only its eyes and its bow stay.
    Vanish: [6, (t, u) => {
      const g = k(t, [0.6, 0], [1.5, 1], [4.2, 1], [4.6, 0, 'snap'])
      return { gone: clamp(g), look: [k(t, [1.6, 0], [1.9, -0.5], [2.6, -0.5], [2.9, 0.5], [3.7, 0.5], [4, 0]), 0.05], eye: blink(t, 1.7, 2.75, 3.85), smile: 1.3, happy: +(t > 4.7 && t < 5.5), brow: [0.8 * g, 0], rL: mix(RL, [-0.44, 0.6 + dy, 0.4], g), rR: mix(RR, [0.44, 0.6 + dy, 0.4], g), root: [0.08 * wave(u, 1), 0, 0] }
    }],
    // Doors are for others.
    Through: [5, (t, u) => {
      const z = k(t, [0.4, -0.9], [1.9, 0.62], [3.6, 0.62], [4.8, -0.9]), w = on(t, 1.9, 3.5, 0.25)
      return { root: [0, 0, z], look: [k(t, [1.9, 0], [2.2, -0.4], [2.8, 0.4], [3.4, 0]), 0], brow: [w, 0], smile: 1.3, happy: +(t > 1 && t < 1.8), eye: blink(t, 2.5), rL: [-0.4, 0.62 + dy, 0.44], rR: [0.4, 0.62 + dy, 0.44], hem: 4, p: { door: [0, 0.02, 0.0, 1] } }
    }],
    Lantern: [5, (t, u) => {
      const x = k(t, [0, -0.6], [1.9, 0.6], [2.5, 0.6], [4.4, -0.6], [5, -0.6]), s = 0.22 * wave(u, 3), lx = 0.4 * x + 0.02, y = 0.86 + dy
      return { twist: 0.55 * x, root: [0.12 * x, 0, 0], look: [0.3 * x, -0.05], brow: [0.8, 0], mouth: 0.22, smile: 0.4, eye: 1.05 * blink(t, 1, 2.2, 3.6), hR: [lx + 0.1, y, f + 0.05], rL: [-0.5, 0.42 + dy, 0.2], p: { lantern: [lx + 0.12 * x + 0.1, y - 0.04, f + 0.1, 1.1, 0, 0, s] } }
    }],
    // Everything on the desk floats, and the work gets done.
    Poltergeist: [4, (t, u) => {
      const at = (i, n) => { const a = u * PI * 2 + i * PI * 2 / n; return [0.8 * cos(a), 0.86 + 0.12 * sin(a * 2 + i), 0.62 * sin(a)] }
      return { hL: [-0.66, 0.96 + dy + 0.05 * wave(u, 4), 0.4], hR: [0.66, 0.96 + dy - 0.05 * wave(u, 4), 0.4], look: [0.25 * wave(u, 1), 0.1], brow: [0.4, 0.6], mouth: 0.35, eye: blink(t, 1.6), sq: 0.03 * wave(u, 2), hem: 4, p: { mug: [...at(0, 4), 1.05, 0, 0, 0.4 * wave(u, 2)], pencil: [...at(1, 4), 1.2, 0, 0, u * PI * 4], ball1: [...at(2, 4), 1.1], hammer: [...at(3, 4), 0.8, 0, 0, -u * PI * 4], laptop: [0, 0.12 + 0.03 * wave(u, 2), f + 0.12, 0.85, 0, 0, 0.06 * wave(u, 2)] } }
    }],
    Sweep: [3, (t, u) => {
      const s = wave(u, 3)
      return { twist: -0.2 * s, tilt: -0.07 * s, root: [0.05 * s, 0, 0], look: [0.2 * s, -0.25], smile: 1.3, eye: blink(t, 1.2), hR: [0.24 + 0.1 * s, 0.72 + dy, f], hL: [0.06 + 0.02 * s, 0.5 + dy, f + 0.02], p: { broom: [0.12 + 0.12 * s, 0.52, f + 0.08, 1.05, 0, 0, 0.42 * s], ...Object.fromEntries([1, 2, 3].map((i) => { const v = mod(u * 3 + i / 3); return [`dust${i}`, [0.35 + 0.42 * v, 0.06 + 0.24 * v * (i % 2 ? 1 : 0.5), f + 0.1, 1.3 * sin(PI * v)]] })) } }
    }],
    // Fades like an old bulb.
    Fade: [4, (t, u) => {
      const g = on(t, 0.4, 0.62, 0.05) * 0.96 + on(t, 0.85, 1.35, 0.05) * 0.96 + on(t, 2.5, 2.7, 0.05) * 0.96
      return { gone: clamp(g), sq: -0.1, head: [0, 0, 0.05], look: [0.15 * wave(u, 1), -0.2], brow: [0.3, -1], smile: -1, eye: 0.8 * blink(t, 1.8, 3.2), rL: [-0.36, 0.34 + dy, 0.36], rR: [0.36, 0.34 + dy, 0.36], root: [0, -0.04, 0], hem: 1, p: { drop1: [0.22, 0.72 + dy - 0.42 * mod(t, 2), 0.6, on(mod(t, 2), 0.1, 1.4, 0.2)] } }
    }],
    // Drags its chain up and down the hall.
    Chained: [5, (t, u) => {
      const v = mod(u * 5), pull = k(v, [0, 0], [0.45, 1], [1, 0]), x = 0.16 * wave(u, 1)
      return { root: [0.02 + x, 0, 0], tilt: -0.12 * pull, twist: 0.3, look: [0.25, 0], sq: -0.04 * pull, brow: [0.2, 0.4], smile: -0.5, eye: 0.7 * blink(t, 1.4, 3.7), rL: [-0.4, 0.34 + dy, 0.3], rR: [0.48, 0.44 + dy, 0.3], p: { iron: [-0.4 + x - 0.06 * pull, 0.02, 0.42, 1.1, 0, PI, 0.05 * pull] } }
    }],
    // Afraid of a mouse.
    Mouse: [5, (t, u) => {
      const mx = k(t, [0.2, -1.3], [2, 0.06, 'out'], [2.9, 0.06], [4.2, 1.35, 'in']), a = on(t, 1.5, 3.9, 0.12, 0.5), s = sin(t * 44) * a
      return { root: [0.12 * a, 0.12 * a, 0], b: [0.014 * s, 0, 0], sq: 0.1 * a, twist: -0.2 * a, look: [k(t, [0.5, 0], [1.2, -0.4], [2.5, -0.1], [3.6, 0.4], [4.3, 0]), -0.3 * (t > 0.6 && t < 4)], mouth: 0.9 * on(t, 1.5, 3.4, 0.08, 0.3), brow: [a, -0.8 * a], smile: 1 - 1.8 * a, eye: (1 + 0.2 * a) * blink(t, 0.6, 4.4), hL: mix(RL, [-0.4, 0.84 + dy, 0.42], a), hR: mix(RR, [0.4, 0.84 + dy, 0.42], a), hem: 4, p: { mouse: [mx, 0.02 + 0.02 * abs(sin(t * 16)) * (t < 1.9 || t > 2.9), 0.62, 1.25, 0, 0, 0.1 * sin(t * 9) * on(t, 2, 2.9)] } }
    }],
    Whirl: [3, (t, u) => {
      const s = k(t, [0.2, 0], [0.5, -0.5], [1.8, PI * 6, 'out']), w = on(t, 0.4, 1.8, 0.2, 0.5), e = on(t, 1.7, 2.8, 0.2)
      return { turn: s, root: [0, 0.05 * w, 0], sq: 0.12 * w - 0.06 * on(t, 1.75, 2.1, 0.1), happy: +(t > 0.4 && t < 2.7), smile: 1.4, mouth: 0.6 * e, hL: null, rL: mix(RL, mix([-0.5, 0.3 + dy, 0], [-0.68, 0.96 + dy, 0.4], e), Math.max(w, e)), rR: mix(RR, mix([0.5, 0.3 + dy, 0], [0.68, 0.96 + dy, 0.4], e), Math.max(w, e)), p: puff(t, 1.75, 6, 0, T - 0.4, 0.85) }
    }],
    // Back in its place.
    Rest: [5, (t, u) => {
      const b = 0.5 + 0.5 * wave(u, 1, -0.25)
      return { root: [0.16, -0.34 + 0.05 * b, 0], size: 0.92, still: 1, eye: 0.07, smile: 0.7, mouth: 0.12 * b, tilt: -0.05, rL: [-0.3, 0.44 + dy, 0.42], rR: [0.3, 0.44 + dy, 0.42], hem: 0, p: { tomb: [-0.5, 0.05, -0.1, 1.1, 0, 0.15, 0.06], mound: [0.12, 0.02, 0.3, 1.12], ...zeds(u) } }
    }],
    Nightcap: [5, (t, u) => {
      const b = 0.5 + 0.5 * wave(u, 1, -0.25), bob = 0.035 * sin(u * PI * 2 * 2)
      return { still: 1, root: [0, 0.03 + bob, 0], sq: 0.02 * b, eye: 0.07, smile: 0.8, mouth: 0.15 * b, rL: [-0.24, 0.5 + dy, 0.44], rR: [0.24, 0.5 + dy, 0.44], hem: 1, p: { nightcap: [0.02, D.headY - 0.14 + bob + 0.02 * b, 0, 1.0, 0, 0, -0.12 + 0.05 * wave(u, 1)], ...zeds(u) } }
    }],
    Treat: [5, (t, u) => {
      const a = k(t, [0.3, 0], [0.8, 1, 'snap'], [4, 1], [4.5, 0]), g = on(t, 1.3, 3.8, 0.35), y = 0.2 + 0.03 * wave(u, 4)
      return { tilt: 0.05 * wave(u, 2) * a, lean: 0.07 * g, happy: +(t > 1.6 && t < 3.8), smile: 1.4, brow: [0.8 * a, 0], look: [0, -0.05], eye: blink(t, 0.6, 4.2), hL: mix(RL, [-0.2, y + 0.16, f + 0.02], a), hR: mix(RR, mix([0.24, y + 0.2, f + 0.02], [0.44, 0.6 + dy, f + 0.12], g), a), p: { bucket: [-0.16, y - 0.06, f + 0.12, 1.15 * clamp(a, 0, 1.1)], sweet: [0.46, 0.73 + dy + 0.02 * wave(u, 6), f + 0.2, 1.2 * g, 0, 0, 0.2 * wave(u, 4)] } }
    }]
  }
}
export const states = {
  idle: ['Sit', 'Vanish', 'Look', 'Yawn', 'Whistle'], thinking: ['Ponder', 'Idea', 'Pace', 'Vanish'],
  running_tool: ['Poltergeist', 'Type', 'Sweep', 'Through', 'Frenzy', 'Juggle', 'Stir'], waiting_subagent: ['Chained', 'Watch', 'Mug', 'Whistle', 'Tap'],
  needs_approval: ['Boo', 'Wave', 'Knock', 'Sign', 'Bell'], your_turn: ['Treat', 'Cheer', 'Tada', 'Dance', 'Whirl'],
  failed: ['Mouse', 'Fade', 'Rain', 'Dizzy', 'Sulk'], unresponsive: ['Droop', 'Doze', 'Stare', 'Fade'], ended: ['Rest', 'Nightcap', 'Sleep'],
  planning: ['Blueprint', 'Checklist', 'Ponder', 'Idea'], typing: ['Type', 'Poltergeist', 'Peck', 'Groove'], hammering: ['Hammer', 'Saw', 'Bonk', 'Sweep'],
  searching: ['Lantern', 'Through', 'Magnify', 'Look'], completed: ['Whirl', 'AllDone', 'Tada', 'Cheer', 'Treat'], stopped: ['Rest', 'Nightcap', 'Sleep']
}
