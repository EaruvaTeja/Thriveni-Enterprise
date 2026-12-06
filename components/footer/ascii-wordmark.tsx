'use client'

import { useEffect, useRef } from 'react'

// Port of the wordmark script in design/footer.html (plan 17), without the click ring (T4.1.3).
// The word is drawn as shapes, painted once, then turned into characters on a grid.
// Hover and touch react only on the characters of the word (fix F8 is handled by the
// layout gate: the canvas is hidden without JavaScript, see footer.css).

type Patch = [number, number, number, number, string]
type Letter = {
  w: number
  d?: string
  patch?: Patch[]
  draw?: (o: CanvasRenderingContext2D) => void
}
type Cell = { c: number; r: number; ch: string; letter?: boolean }

const WORD: Letter[] = [
  { w: 68, d: 'M0 0H68V19H44V100H24V19H0Z' },
  {
    w: 64,
    d: 'M0 0H20V33C25 28 32 26 40 26C56 26 64 36 64 52V100H44V54C44 46 39 43 33 43C26 43 20 48 20 56V100H0Z',
    patch: [[44, 68, 64, 100, '#']],
  },
  { w: 48, d: 'M0 27H20V37C26 29 35 25 48 27V46C32 43 20 50 20 63V100H0Z' },
  { w: 20, d: 'M0 0H20V17H0ZM0 27H20V100H0Z', patch: [[0, 66, 20, 100, '#']] },
  {
    w: 76,
    d: 'M0 27H22L38 76L54 27H76L50 100H26Z',
    patch: [
      [44, 27, 76, 100, '#'],
      [24, 70, 44, 100, '#'],
    ],
  },
  {
    w: 72,
    patch: [[0, 48, 20, 68, '#']],
    // One even-odd shape (outer and inner ellipse), then the bar, then the opening cut out of the ring.
    // The older version cut the inner ellipse with destination-out, which left stray dots in the counter.
    draw: (o) => {
      o.beginPath()
      o.ellipse(36, 63.5, 36, 37.5, 0, 0, 6.2832)
      o.closePath()
      o.ellipse(36, 64, 16, 23, 0, 0, 6.2832)
      o.fill('evenodd')
      o.fillRect(14, 57, 50, 12)
      o.globalCompositeOperation = 'destination-out'
      o.fillRect(48, 69, 30, 12)
      o.globalCompositeOperation = 'source-over'
    },
  },
  {
    w: 64,
    d: 'M0 27H20V35C25 29 32 26 40 26C56 26 64 36 64 52V100H44V54C44 46 39 43 33 43C26 43 20 48 20 56V100H0Z',
  },
  { w: 20, d: 'M0 0H20V17H0ZM0 27H20V100H0Z', patch: [[0, 66, 20, 100, '#']] },
]

const LETTERS = WORD.reduce((a, l) => a + l.w, 0)
const BASE: Record<string, [number, number, number]> = {
  '%': [15, 29, 24],
  '#': [15, 29, 24],
  '.': [128, 152, 139],
}
const GREEN: [number, number, number] = [31, 122, 74]
const DENSER: Record<string, string> = { '%': '#', '#': '%', '.': '.' }

function rgba(c: [number, number, number], a?: number) {
  return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a == null ? 1 : a) + ')'
}

export function AsciiWordmark({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const stage = cv.parentElement
    if (!stage) return
    const foot = stage.closest('footer')
    const cx = cv.getContext('2d')
    const still = document.createElement('canvas')
    const sx = still.getContext('2d')
    if (!cx || !sx) return

    stage.dataset.js = '1'
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    // The stage uses var(--mono), so its computed family is the real IBM Plex Mono name.
    const MONO = getComputedStyle(stage).fontFamily

    let W = 0
    let H = 0
    let cw = 7
    let chh = 12
    let cols = 0
    let rows = 0
    let grid: (Cell | undefined)[] = []
    let dpr = 1
    let mx = 0
    let my = 0
    let tx = 0
    let ty = 0
    let amp = 0
    let target = 0
    let raf = 0
    let release = 0
    let lastW = 0
    let lastD = 0

    const size = (c: HTMLCanvasElement, g: CanvasRenderingContext2D, w: number, h: number) => {
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      cx.clearRect(0, 0, W, H)
      cx.drawImage(still, 0, 0, W, H)
      if (amp < 0.02) return
      const R = Math.max(300, Math.pow(chh * 3, 2))
      const reach = Math.sqrt(R * 3)
      const hit: [Cell, number, number, number][] = []
      for (
        let r = Math.max(0, Math.floor((my - reach) / chh));
        r <= Math.min(rows - 1, Math.ceil((my + reach) / chh));
        r++
      ) {
        for (
          let c = Math.max(0, Math.floor((mx - reach) / cw));
          c <= Math.min(cols - 1, Math.ceil((mx + reach) / cw));
          c++
        ) {
          const q = grid[r * cols + c]
          if (!q || !q.letter) continue
          const x = (c + 0.5) * cw
          const y = (r + 0.5) * chh
          const k = Math.exp(-((x - mx) * (x - mx) + (y - my) * (y - my)) / R) * amp
          if (k >= 0.06) hit.push([q, x, y, k])
        }
      }
      hit.forEach((h) => cx.clearRect(h[1] - cw / 2, h[2] - chh / 2, cw, chh))
      cx.textAlign = 'center'
      cx.textBaseline = 'middle'
      cx.font = '500 ' + (cw / 0.63).toFixed(2) + 'px ' + MONO
      hit.forEach((h) => {
        const q = h[0]
        const k = h[3]
        const m = Math.min(1, k * 1.7)
        const base = BASE[q.ch]
        const col = base.map((v, n) => Math.round(v + (GREEN[n] - v) * m)) as [number, number, number]
        cx.save()
        cx.translate(h[1], h[2])
        if (!reduce) {
          cx.rotate(k * (h[1] > mx ? 1 : -1) * 0.45)
          const z = 1 + k * 0.3
          cx.scale(z, z)
        }
        cx.fillStyle = rgba(col)
        cx.fillText(k > 0.35 ? DENSER[q.ch] : q.ch, 0, 0)
        cx.restore()
      })
    }

    const tick = () => {
      if (reduce) {
        mx = tx
        my = ty
        amp = target
      } else {
        mx += (tx - mx) * 0.55
        my += (ty - my) * 0.55
        amp += (target - amp) * 0.35
      }
      draw()
      if (Math.abs(tx - mx) > 0.5 || Math.abs(ty - my) > 0.5 || Math.abs(target - amp) > 0.02) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
        if (!target) {
          amp = 0
          draw()
        }
      }
    }

    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const off = () => {
      target = 0
      run()
    }

    // Only the characters of the word count: a 3x3 check around the pointer (plan 17).
    const onLetters = (x: number, y: number) => {
      const c = Math.floor(x / cw)
      const r = Math.floor(y / chh)
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const cc = c + dc
          const rr = r + dr
          if (cc < 0 || rr < 0 || cc >= cols || rr >= rows) continue
          const q = grid[rr * cols + cc]
          if (q && q.letter) return true
        }
      }
      return false
    }

    const point = (e: PointerEvent) => {
      clearTimeout(release)
      const b = cv.getBoundingClientRect()
      const x = e.clientX - b.left
      const y = e.clientY - b.top
      if (!onLetters(x, y)) {
        if (target) off()
        return
      }
      tx = x
      ty = y
      if (amp < 0.05) {
        mx = x
        my = y
      }
      target = 1
      run()
    }

    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') release = window.setTimeout(off, 700)
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') off()
    }

    const build = () => {
      dpr = Math.min(devicePixelRatio || 1, 2)
      W = stage.clientWidth - parseFloat(getComputedStyle(stage).paddingLeft) * 2
      if (!W) return
      sx.font = '500 12px ' + MONO
      const labelW = sx.measureText(label).width
      const beside = W - labelW - 56 >= W * 0.62 // label beside the word, or under it
      const wordW = beside ? Math.min(W - labelW - 56, W * 0.72) : W * 0.97
      const tall = W < 520 ? 1.15 : W < 700 ? 1.2 : 1 // taller letters on phones
      const gap = tall > 1 ? 14 : 8
      const s = wordW / (LETTERS + gap * (WORD.length - 1))
      const perStem = Math.max(4, Math.round((20 * s) / 5.6)) // characters across one stem
      cw = (20 * s) / perStem
      chh = (cw * 12) / 7
      const capH = 100 * s * tall
      const base = Math.ceil((capH - 0.65 * chh) / chh) + 1 // row the letters stand on
      const top = base * chh + 0.65 * chh - capH
      rows = base + 2
      cols = Math.floor(W / cw + 0.01)
      H = rows * chh + (beside ? 0 : 24)
      cv.style.height = H + 'px'
      size(cv, cx, W, H)
      size(still, sx, W, H)

      // 1. paint the word once, oversampled, and read how much of each character cell it covers
      const SX = 6
      const SY = 10
      const oc = document.createElement('canvas')
      const o = oc.getContext('2d')
      if (!o) return
      oc.width = cols * SX
      oc.height = rows * SY
      const at: number[] = []
      let u = 0
      WORD.forEach((l) => {
        const x = (Math.round((u * s) / cw) * cw) / s
        at.push(x)
        u += l.w + gap
        o.setTransform((s * SX) / cw, 0, 0, (s * tall * SY) / chh, (x * s * SX) / cw, (top * SY) / chh)
        if (l.draw) l.draw(o)
        else o.fill(new Path2D(l.d))
      })
      const px = o.getImageData(0, 0, oc.width, oc.height).data
      grid = new Array(cols * rows)
      for (let r = 0; r <= base; r++) {
        for (let c = 0; c < cols; c++) {
          let sum = 0
          for (let j = 0; j < SY; j++) {
            for (let i = 0; i < SX; i++) sum += px[((r * SY + j) * oc.width + c * SX + i) * 4 + 3]
          }
          const cov = sum / (SX * SY * 255)
          let ch = cov >= 0.8 ? '%' : cov >= 0.42 ? '#' : cov >= (tall > 1 ? 0.18 : 0.1) ? '.' : ''
          if (ch === '%') {
            const ux = ((c + 0.5) * cw) / s
            const uy = ((r + 0.5) * chh - top) / (s * tall)
            WORD.forEach((l, n) => {
              ;(l.patch || []).forEach((p) => {
                const lx = ux - at[n]
                if (lx >= p[0] && lx < p[2] && uy >= p[1] && uy < p[3]) ch = p[4]
              })
            })
          }
          if (ch) grid[r * cols + c] = { c, r, ch, letter: true }
        }
      }

      // drop stray single dots (anti-aliasing specks) that touch no other character
      for (let r = 0; r <= base; r++) {
        for (let c = 0; c < cols; c++) {
          const q0 = grid[r * cols + c]
          if (!q0 || q0.ch !== '.') continue
          let near = false
          for (let dr = -1; dr <= 1 && !near; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr
              const nc = c + dc
              if ((!dr && !dc) || nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue
              const n2 = grid[nr * cols + nc]
              if (n2 && n2.ch !== '.') {
                near = true
                break
              }
            }
          }
          if (!near) grid[r * cols + c] = undefined
        }
      }

      // 2. dotted baseline, then the copyright line at its end
      const dotEnd = beside ? W - labelW - 14 : W
      for (let c = 0; c < cols; c++) {
        if (!grid[base * cols + c] && (c + 1) * cw <= dotEnd) grid[base * cols + c] = { c, r: base, ch: '.' }
      }
      sx.clearRect(0, 0, W, H)
      sx.textAlign = 'center'
      sx.textBaseline = 'middle'
      sx.font = '500 ' + (cw / 0.63).toFixed(2) + 'px ' + MONO
      grid.forEach((q) => {
        if (!q) return
        sx.fillStyle = rgba(BASE[q.ch])
        sx.fillText(q.ch, (q.c + 0.5) * cw, (q.r + 0.5) * chh)
      })
      sx.fillStyle = '#0F1D18'
      sx.textAlign = 'right'
      const fs = Math.min(12, (12 * W) / labelW)
      sx.font = '500 ' + fs.toFixed(2) + 'px ' + MONO
      sx.fillText(label, W, beside ? (base + 0.5) * chh : rows * chh + 12)
      amp = 0
      target = 0
      draw()
    }

    const layout = (force?: boolean) => {
      const w = stage.clientWidth
      const d = devicePixelRatio
      if (force === true || w !== lastW || d !== lastD) {
        lastW = w
        lastD = d
        build()
      }
    }
    const onResize = () => layout()

    cv.addEventListener('pointermove', point)
    cv.addEventListener('pointerdown', point)
    cv.addEventListener('pointerup', onUp)
    cv.addEventListener('pointercancel', off)
    cv.addEventListener('pointerleave', onLeave)

    layout(true)
    window.addEventListener('resize', onResize)
    const ro = window.ResizeObserver && foot ? new ResizeObserver(() => layout()) : null
    if (ro && foot) ro.observe(foot)
    // Only the canvas uses this font, so ask for it and redraw once it arrives.
    // If the font cannot load, the drawn word keeps the fallback font; nothing else depends on it.
    document.fonts?.load('500 12px ' + MONO, label).then(() => layout(true), () => undefined)

    return () => {
      cv.removeEventListener('pointermove', point)
      cv.removeEventListener('pointerdown', point)
      cv.removeEventListener('pointerup', onUp)
      cv.removeEventListener('pointercancel', off)
      cv.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
      ro?.disconnect()
      cancelAnimationFrame(raf)
      clearTimeout(release)
    }
  }, [label])

  return <canvas id="fcv" ref={ref} role="img" aria-label={'Thriveni. ' + label} />
}
