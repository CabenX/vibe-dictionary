import { useEffect, useRef, useState } from 'react'
import type { DemoProps } from './DemoFallback'
import { Compare } from './lib/Controls'
import { createGame } from './lib/game'

export function GameDevDemo(props:DemoProps) {
  return <Game key={props.demoId} {...props}/>
}

function Game({demoId:id,locale}:DemoProps) {
  const fr=locale==='fr'
  const [on,setOn]=useState(true)
  const [amount,setAmount]=useState(7)
  const canvas=useRef<HTMLCanvasElement>(null)
  const game=useRef<ReturnType<typeof createGame>|undefined>(undefined)
  useEffect(()=>{
    const instance=createGame(canvas.current!,id,on,fr)
    game.current=instance
    return ()=>instance.dispose()
  },[id,on,fr])
  useEffect(()=>{if(game.current)game.current.rate=amount},[amount,on,fr])
  const action=({
    'hitstop':fr?'Frapper':'Strike',
    'knockback':fr?'Frapper':'Strike',
    'hitbox-hurtbox':fr?'Frapper':'Strike',
    'screen-shake':'Impact',
    'telegraphing':fr?'Esquiver':'Dodge',
    'invincibility-frames':fr?'Piège':'Trap',
    'particle-burst':fr?'Explosion':'Burst',
    'lerp-smoothing':fr?'Déplacer':'Move',
    'responsive-controls':fr?'Bondir':'Dash',
    'camera-damping':fr?'Déplacer':'Move',
    'parallax-scrolling':fr?'Inverser':'Reverse',
    'squash-and-stretch':fr?'Rebond':'Bounce',
    'variable-jump':fr?'Sauter · maintenir':'Jump · hold'
  } as Record<string,string>)[id]??(fr?'Sauter':'Jump')
  const release=()=>game.current?.release()
  function control(label:string,dir=0) {
    return <button type="button" className="vd-action vd-hold" aria-label={dir?(dir<0?fr?'Gauche':'Left':fr?'Droite':'Right'):label}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);game.current?.press(undefined,undefined,dir)}}
      onLostPointerCapture={release} onPointerUp={release} onPointerCancel={release}
      onKeyDown={e=>{
        if(e.key===' '||e.key==='Enter') {
          e.preventDefault()
          if(!e.repeat)game.current?.press(undefined,undefined,dir)
        }
      }}
      onKeyUp={release} onBlur={release}
      onClick={e=>{if(e.detail===0){game.current?.press(undefined,undefined,dir);release()}}}>
      {label}</button>
  }
  return <div className="vd">
    <canvas className="vd-hold" ref={canvas} width="800" height="288" aria-label={action}
      onPointerDown={e=>{
        e.currentTarget.setPointerCapture(e.pointerId)
        const box=e.currentTarget.getBoundingClientRect()
        game.current?.press((e.clientX-box.left)*400/box.width,(e.clientY-box.top)*144/box.height)
      }} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}/>
    <div className="vd-row">
      {id==='air-control'&&control('←',-1)}
      {control(action)}
      {id==='air-control'&&control('→',1)}
      <Compare locale={locale} game on={on} change={setOn}/>
      {id==='lerp-smoothing'&&<input aria-label={fr?'Vitesse':'Speed'} type="range" min="1" max="18"
        value={amount} onChange={e=>setAmount(+e.target.value)}/>}
    </div>
  </div>
}
