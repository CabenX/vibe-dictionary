import type { DemoProps } from '../DemoFallback'
import './demo.css'

export function Compare({ locale, on, change, game }: Pick<DemoProps,'locale'> & {
  on: boolean
  change: (value: boolean) => void
  game?: boolean
}) {
  const fr = locale === 'fr'
  const labels = game ? (fr ? ['Sans','Avec'] : ['Off','On']) : (fr ? ['Avant','Après'] : ['Before','After'])
  return <div className="vd-switch">{labels.map((label,i) =>
    <button type="button" key={label} aria-pressed={on === !!i} onClick={() => change(!!i)}>{label}</button>
  )}</div>
}

export function paint(canvas: HTMLCanvasElement) {
  const style = getComputedStyle(canvas)
  const c = canvas.getContext('2d')!
  c.setTransform(2,0,0,2,0,0)
  c.clearRect(0,0,400,144)
  c.fillStyle = style.color
  return { c, fg: style.color, bg: style.getPropertyValue('--background').trim(),
    red: style.getPropertyValue('--highlight').trim() }
}
