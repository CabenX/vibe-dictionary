import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Bezier, CssProps, DemoSpec, Locale } from '../types/dictionary'
import { startPreset, type Preset, type Sound } from './lib/audioEngine'
import { Compare, paint } from './lib/Controls'

type Props = { spec: DemoSpec; locale: Locale }
type Of<K extends DemoSpec['kind']> = { spec: Extract<DemoSpec, { kind: K }>; locale: Locale }

/** Reusable demo engines driven by data. Every engine is 186px tall: a 144px stage and a control row. */
export function ParamDemo({ spec, locale }: Props) {
  switch (spec.kind) {
    case 'typography': return <Typography spec={spec} locale={locale} />
    case 'color': return <Color spec={spec} locale={locale} />
    case 'layout': return <Layout spec={spec} locale={locale} />
    case 'easing': return <Easing spec={spec} locale={locale} />
    case 'audio-preset': return <AudioPreset spec={spec} locale={locale} />
    case 'prompt-diff': return <PromptDiff spec={spec} locale={locale} />
  }
}

function css(props: CssProps): CSSProperties {
  return Object.fromEntries(Object.entries(props).map(([key, value]) =>
    [key.startsWith('--') ? key : key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()), value]))
}

function Typography({ spec, locale }: Of<'typography'>) {
  const [on, setOn] = useState(true)
  const label = (on ? spec.labelAfter : spec.labelBefore)?.[locale]
  return <div className="vd">
    <div className="vd-stage" data-scroll>
      <p className="vd-type" style={css(on ? spec.afterCss : spec.beforeCss)}>{spec.sample[locale]}</p>
      {label && <p className="vd-caption">{label}</p>}
    </div>
    <div className="vd-row"><Compare locale={locale} on={on} change={setOn} /></div>
  </div>
}

function Color({ spec, locale }: Of<'color'>) {
  const [on, setOn] = useState(true)
  const background = on ? spec.bgAfter : spec.bgBefore
  const color = on ? spec.fgAfter : spec.fgBefore
  return <div className="vd">
    <div className="vd-stage">
      <div className="vd-swatches">
        {spec.swatches.map((swatch, i) => <span key={i} title={swatch} style={{ background: swatch }} />)}
      </div>
      <div className="vd-card" style={{ background, color }}>{spec.sample[locale]}</div>
      <p className="vd-caption">{color} / {background}</p>
    </div>
    <div className="vd-row"><Compare locale={locale} on={on} change={setOn} /></div>
  </div>
}

const LAYOUTS: Record<Of<'layout'>['spec']['mode'], CSSProperties> = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 },
  flex: { display: 'flex', gap: 6 },
  spacing: { display: 'flex', flexDirection: 'column', gap: 4 },
  alignment: { display: 'flex', gap: 6 },
  'z-index': {},
}

function Layout({ spec, locale }: Of<'layout'>) {
  const [on, setOn] = useState(true)
  const stacked = spec.mode === 'z-index'
  const style = css(on ? spec.afterStyle : spec.beforeStyle)
  const count = Math.max(1, Math.min(spec.itemCount ?? (stacked ? 3 : 4), 12))
  return <div className="vd">
    <div className="vd-stage">
      <div className={stacked ? 'vd-layout vd-stack' : 'vd-layout'} style={stacked ? undefined : { ...LAYOUTS[spec.mode], ...style }}>
        {Array.from({ length: count }, (_, i) => <span key={i} className="vd-item"
          style={stacked ? { left: 12 + i * 44, top: 8 + i * 16, zIndex: i + 1, ...(i === 0 ? style : {}) } : undefined}>
          {i + 1}
        </span>)}
      </div>
    </div>
    <div className="vd-row"><Compare locale={locale} on={on} change={setOn} /></div>
  </div>
}

function Easing({ spec, locale }: Of<'easing'>) {
  const fr = locale === 'fr'
  const [on, setOn] = useState(true)
  const [run, setRun] = useState(0)
  const bezier: Bezier = on ? spec.afterBezier : spec.beforeBezier
  const [x1, y1, x2, y2] = bezier
  const duration = spec.durationMs ?? 1200
  return <div className="vd">
    <div className="vd-stage vd-ease">
      <svg viewBox="0 0 100 100" role="img" aria-label={fr ? 'Courbe d’accélération' : 'Easing curve'}>
        <path d="M0 100V0M0 100H100" stroke="var(--edge)" />
        <path d={`M0 100C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`}
          stroke="var(--highlight)" strokeWidth="3" />
      </svg>
      <div>
        <div className="vd-track">
          <span key={`${on}-${run}`} className="vd-ball"
            style={{ animationTimingFunction: `cubic-bezier(${bezier.join(',')})`, animationDuration: `${duration}ms` }} />
        </div>
        <p className="vd-caption">cubic-bezier({bezier.join(', ')}) · {duration} ms</p>
      </div>
    </div>
    <div className="vd-row">
      <button type="button" className="vd-action" onClick={() => setRun(run + 1)}>{fr ? '↻ Rejouer' : '↻ Replay'}</button>
      <Compare locale={locale} on={on} change={setOn} />
    </div>
  </div>
}

function describe(spec: Preset, after: boolean) {
  const hz = `${after ? spec.freqAfter : spec.freqBefore} Hz`
  const detune = after && spec.detune ? ` · ${spec.detune} cents` : ''
  if (!spec.filterType) return hz + detune
  const gain = spec.filterType === 'peaking' ? ` · ${after ? spec.gainDb ?? 0 : 0} dB` : ''
  return `${spec.filterType} · ${hz}${gain}${detune}`
}

function AudioPreset({ spec, locale }: Of<'audio-preset'>) {
  const fr = locale === 'fr'
  const [on, setOn] = useState(true)
  const [sound, setSound] = useState<Sound>()
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => () => sound?.stop(), [sound])
  useEffect(() => sound?.update(on, 0), [sound, on])
  useEffect(() => {
    const samples = new Float32Array(2048)
    let frame = 0
    function draw() {
      const { c, red } = paint(canvas.current!)
      c.strokeStyle = red
      c.lineWidth = 1.6
      c.beginPath()
      sound?.analyser.getFloatTimeDomainData(samples)
      for (let i = 0; i < samples.length; i++) c.lineTo(i * 400 / samples.length, 72 - samples[i] * 51)
      c.stroke()
      if (sound) frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [sound])
  return <div className="vd">
    <div className="vd-wave">
      <canvas ref={canvas} width="800" height="288" aria-label={fr ? 'Forme d’onde' : 'Waveform'} />
      <p className="vd-caption">{describe(spec, on)}</p>
    </div>
    <div className="vd-row">
      <button type="button" className="vd-action" onClick={() => {
        if (sound) sound.stop()
        else setSound(startPreset(spec, on, () => setSound(undefined)))
      }}>{sound ? fr ? '■ Arrêter' : '■ Stop' : fr ? '▶ Écouter' : '▶ Play'}</button>
      <Compare locale={locale} on={on} change={setOn} />
    </div>
  </div>
}

function PromptDiff({ spec, locale }: Of<'prompt-diff'>) {
  const fr = locale === 'fr'
  return <div className="vd">
    <div className="vd-stage vd-diff" data-scroll tabIndex={0} role="group"
      aria-label={fr ? 'Prompt flou comparé au prompt précis' : 'Vague prompt compared with precise prompt'}>
      <div className="vd-tile"><h4>{fr ? 'Prompt flou' : 'Vague prompt'}</h4><p>{spec.vague[locale]}</p></div>
      <div className="vd-tile" data-precise><h4>↓ {fr ? 'Prompt précis' : 'Precise prompt'}</h4><p>{spec.precise[locale]}</p></div>
      <div><h4>{fr ? 'Ce que ça change' : 'What it changes'}</h4><p>{spec.outcome[locale]}</p></div>
    </div>
  </div>
}
