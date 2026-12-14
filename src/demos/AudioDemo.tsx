import { useEffect, useRef, useState } from 'react'
import type { DemoProps } from './DemoFallback'
import { Compare, paint } from './lib/Controls'
import { startSound, type Sound } from './lib/audioEngine'

export function AudioDemo(props: DemoProps) {
  return <Player key={props.demoId} {...props} />
}

function Player({demoId,locale}: DemoProps) {
  const fr = locale==='fr'
  const low = demoId==='low-pass-filter'
  const pan = demoId==='stereo-panning'
  const [value,setValue] = useState(low ? 900 : 100)
  const [on,setOn] = useState(true)
  const [sound,setSound] = useState<Sound>()
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(()=>()=>sound?.stop(),[sound])
  useEffect(()=>sound?.update(on,value),[sound,on,value])
  useEffect(()=>{
    const samples = new Float32Array(2048)
    let frame = 0
    function draw() {
      const {c,red,fg} = paint(canvas.current!)
      c.strokeStyle = fg
      c.globalAlpha = .12
      for(let x=0;x<=400;x+=25) c.fillRect(x,16,1,112)
      c.globalAlpha = 1
      c.strokeStyle = red
      c.lineWidth = 1.6
      c.beginPath()
      sound?.analyser.getFloatTimeDomainData(samples)
      for(let i=0;i<samples.length;i++) c.lineTo(i*400/samples.length,72-samples[i]*51)
      c.stroke()
      if(sound) frame=requestAnimationFrame(draw)
    }
    draw()
    return ()=>cancelAnimationFrame(frame)
  },[sound])
  return <div className="vd">
    <canvas ref={canvas} width="800" height="288" aria-label={fr?'Forme d’onde':'Waveform'} />
    {(low||pan) && <label className="vd-row">
      {low ? fr?'Coupure':'Cutoff' : fr?'Largeur stéréo':'Stereo width'}
      <input type="range" min={low?200:0} max={low?12000:100} step={low?50:1} value={value}
        onChange={e=>{setValue(+e.target.value); setOn(true)}}/>
      <small>{value}{low?' Hz':'%'}</small>
    </label>}
    <div className="vd-row">
      <button type="button" className="vd-action" onClick={()=>{
        if(sound) sound.stop()
        else setSound(startSound(demoId,on,value,()=>setSound(undefined)))
      }}>{sound ? fr?'■ Arrêter':'■ Stop' : fr?'▶ Écouter':'▶ Play'}</button>
      <Compare locale={locale} on={on} change={setOn}/>
    </div>
  </div>
}
