import { useEffect, useRef, useState } from 'react'
import type { DemoProps } from './DemoFallback'
import { Compare } from './lib/Controls'
import { startSound, type Sound } from './lib/audioEngine'
import { drawFilm } from './lib/film'

export function VideoDemo(props: DemoProps) {
  return <Film key={props.demoId} {...props}/>
}

function Film({demoId:id,locale}:DemoProps) {
  const fr = locale==='fr'
  const audio = ['j-cut','l-cut','smash-cut'].includes(id)
  const [on,setOn] = useState(true)
  const [audible,setAudible] = useState(true)
  const [value,setValue] = useState(id==='aspect-ratio-letterbox'?1:50)
  const [playing,setPlaying] = useState(false)
  const [played,setPlayed] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sound = useRef<Sound|undefined>(undefined)
  const position = useRef(0)
  const origin = useRef(0)
  function listen() {
    sound.current=startSound(id,on,0,()=>{
      sound.current=undefined
      origin.current=performance.now()-position.current*1000
    },position.current)
  }
  function play() {
    sound.current?.stop()
    position.current=0
    origin.current=performance.now()
    if(audio&&audible) listen()
    setPlaying(true)
    setPlayed(true)
  }
  useEffect(()=>()=>sound.current?.stop(),[])
  useEffect(()=>{
    sound.current?.update(on,0)
    let frame=0
    function draw() {
      if(playing) position.current=Math.min(4,sound.current?.elapsed()??(performance.now()-origin.current)/1000)
      drawFilm(canvas.current!,id,position.current,on,value,fr)
      if(!playing)return
      if(position.current>=4) {
        sound.current?.stop()
        setPlaying(false)
      } else frame=requestAnimationFrame(draw)
    }
    draw()
    return ()=>cancelAnimationFrame(frame)
  },[playing,on,id,value,fr])
  return <div className="vd">
    <canvas ref={canvas} width="800" height="288" aria-label={fr?'Séquence de quatre secondes':'Four-second clip'}/>
    <div className="vd-row">
      <button type="button" className="vd-action" onClick={play}>{played?fr?'↻ Rejouer':'↻ Replay':fr?'▶ Lire':'▶ Play'}</button>
      {id==='aspect-ratio-letterbox' ? ['16:9','2.39:1','9:16'].map((ratio,i)=>
        <button type="button" key={ratio} aria-pressed={i===value} onClick={()=>setValue(i)}>{ratio}</button>) :
        <Compare locale={locale} on={on} change={setOn}/>}
      {audio&&<button type="button" aria-pressed={audible} onClick={()=>{
        if(audible)sound.current?.stop()
        else if(playing)listen()
        setAudible(!audible)
      }}>{fr?'Son':'Sound'}</button>}
      {id==='color-grading-lut'&&<input type="range" aria-label={fr?'Séparation':'Split'} value={value}
        onChange={e=>{setOn(true);setValue(+e.target.value)}}/>}
    </div>
  </div>
}
