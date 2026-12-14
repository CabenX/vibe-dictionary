import { useEffect, useRef, useState, type ReactNode } from 'react'
import { DemoFallback, type DemoProps } from './DemoFallback'
import { Compare } from './lib/Controls'

export function WebUIDemo(props: DemoProps) {
  return <Experiment key={props.demoId} {...props}/>
}

function Experiment({demoId:id,locale}: DemoProps) {
  const t = (en:string,fr:string)=>locale==='fr'?fr:en
  const [on,setOn] = useState(true)
  const [n,setN] = useState(id==='breadcrumbs'?2:id==='responsive-breakpoints'?85:0)
  const [space,setSpace] = useState(12)
  const [busy,setBusy] = useState(id==='skeleton-loader')
  const [toasts,setToasts] = useState<number[]>([])
  const serial = useRef(0)
  const timer = useRef(0)
  const focus = useRef<HTMLInputElement>(null)
  useEffect(()=>{
    if(id==='skeleton-loader') timer.current=window.setTimeout(()=>setBusy(false),2400)
    return ()=>clearTimeout(timer.current)
  },[id])

  const compare = <Compare locale={locale} on={on} change={setOn}/>
  const button = (label:string,action:()=>void,selected?:boolean)=>
    <button type="button" aria-pressed={selected} onClick={action}>{label}</button>
  function reload() {
    clearTimeout(timer.current)
    setBusy(true)
    timer.current=window.setTimeout(()=>setBusy(false),2400)
  }
  function select(enabled:boolean) {
    setOn(enabled)
    if(id==='skeleton-loader')reload()
  }
  const toggle = (a:string,b:string)=><div className="vd-switch">
    {button(a,()=>select(false),!on)}{button(b,()=>select(true),on)}
  </div>
  const stage = (body:ReactNode,controls:ReactNode=compare,scroll=false)=>
    <div className="vd"><div className="vd-stage" data-scroll={scroll||undefined}>{body}</div>
      {controls && <div className="vd-row">{controls}</div>}
    </div>
  const slider = (label:string)=><label className="vd-row" style={{width:'100%'}}>{label}
    <input type="range" min="0" max="24" value={space} onChange={e=>setSpace(+e.target.value)}/>
    <small>{space} px</small>
  </label>
  const items = [t('Overview','Aperçu'),t('Sessions','Sessions'),t('Revenue','Revenus'),t('Orders','Commandes')]
  const title = t('Summer sessions','Sessions d’été')
  const sub = t('Live from Lisbon','En direct de Lisbonne')
  const save = t('Save','Enregistrer')
  switch(id) {
    case 'glassmorphism':
      return stage(<>
        <div style={{position:'absolute',inset:0,zIndex:-1,background:'radial-gradient(circle at 30% 65%, #fa674e 0 23%,transparent 24%), radial-gradient(circle at 70% 20%, #8a94ff 0 26%,transparent 27%),#ffd676'}}/>
        <div className="vd-glass" style={{backdropFilter:'blur('+space+'px)'}}><b>{title}</b><br/><small>STUDIO  /  04</small></div>
      </>,slider(t('Blur','Flou')))
    case 'skeleton-loader':
      return stage(!busy ? <div className="vd-tile"><b>{title}</b><p>{sub}</p><small>12:00 — 15:00</small></div>
        : on ? [44,90,75].map(width=><div key={width} className="vd-load" style={{width:width+'%'}}/>) : <div className="vd-spin"/>,
        <>{toggle(t('Spinner','Roue'),t('Skeleton','Squelette'))}
          {button(t('Reload','Recharger'),reload)}</>)
    case 'bento-grid':
      return stage(<div style={{display:'grid',gridTemplateColumns:on?'2fr 1fr 1fr':'1fr',gap:4}}>
        {items.map((item,i)=><div key={item} className="vd-tile" style={{
          padding:on?7:3,gridRow:on&&!i?'span 2':'auto',gridColumn:on&&i===1?'span 2':'auto',
          background:on&&!i?'var(--foreground)':undefined,color:on&&!i?'var(--background)':undefined}}>
          {item} {on&&<br/>}<b style={{fontSize:on&&!i?23:13}}>{['+18%','1 824','612 €','46'][i]}</b>
        </div>)}
      </div>)
    case 'micro-interaction':
      return stage(<div className="vd-row"><button type="button" className={on?'vd-spring':''}
        onClick={()=>setN(n+1)}>♥ {t('Like','J’aime')} · {n}</button></div>)
    case 'sticky-header':
      return stage(<>
        <b style={{position:on?'sticky':'relative',top:-12,background:'var(--foreground)',color:'var(--background)',padding:9}}>
          {t('Library · scroll ↓','Bibliothèque · défiler ↓')}</b>
        {Array.from({length:10},(_,i)=><div className="vd-tile" key={i}>0{i}　{items[i%4]}</div>)}
      </>,toggle(t('Normal','Normal'),t('Sticky','Fixe')),true)
    case 'drawer-vs-modal':
      return stage(<>
        <b>{title}</b><p>{sub}</p>
        {!!n && <div onClick={()=>setN(0)} onKeyDown={e=>{if(e.key==='Escape')setN(0)}}
          style={{position:'absolute',inset:0,background:'#15151355',display:'flex',justifyContent:n===1?'center':'end',alignItems:n===1?'center':'stretch'}}>
          <div className="vd-tile vd-row" role="dialog" aria-label={title} onClick={e=>e.stopPropagation()}
            style={{width:n===1?'80%':'54%',flexDirection:'column',animation:'vd-enter .2s ease-out'}}>
            <b>{title}</b><button type="button" autoFocus onClick={()=>setN(0)}>{t('Close','Fermer')}</button>
          </div>
        </div>}
      </>,<>{button(t('Modal','Modale'),()=>setN(1))}{button(t('Drawer','Tiroir'),()=>setN(2))}</>)
    case 'toast-notification':
      return stage(<div aria-live="polite" style={{display:'grid',gap:5}}>
        {!toasts.length && <span>{title}</span>}
        {toasts.map(key=><div key={key} className="vd-toast vd-tile" onAnimationEnd={e=>{
          if(e.animationName==='vd-drain')setToasts(list=>list.filter(k=>k!==key))
        }}>✓ {t('Saved','Enregistré')} · {key}</div>)}
      </div>,button(save,()=>{const key=++serial.current;setToasts(list=>[...list.slice(-2),key])}))
    case 'accordion-disclosure':
      return stage([t('When?','Quand ?'),t('Where?','Où ?')].map((label,i)=>
        <div key={i}>
          <button type="button" style={{width:'100%',textAlign:'left'}} aria-expanded={n===i}
            onClick={()=>setN(n===i?-1:i)}>{n===i?'−':'+'}　{label}</button>
          <div style={{display:'grid',gridTemplateRows:n===i?'1fr':'0fr',transition:'grid-template-rows .25s'}}>
            <div style={{overflow:'hidden'}}><p style={{padding:6}}>{i?sub:'12:00 — 15:00'}</p></div>
          </div>
        </div>),null)
    case 'breadcrumbs': {
      const path = [t('Home','Accueil'),t('Music','Musique'),t('Live','Concerts')]
      return stage(<><div className="vd-row">{path.slice(0,n+1).map((part,i)=>
        <button type="button" key={i} aria-current={i===n?'page':undefined} onClick={()=>setN(i)}>{i?'› ':''}{part}</button>)}</div>
        <div className="vd-row">{n===2?<b>{title}</b>:button('↳ '+path[n+1],()=>setN(n+1))}</div></>,null)
    }
    case 'empty-state':
      return stage(n?<div className="vd-row">{title}{button('×',()=>setN(0))}</div>:on&&<>
        <b>{t('No playlists yet','Aucune playlist')}</b>
        <p>{t('Group your favourite tracks.','Regroupe tes morceaux préférés.')}</p>
        {button(t('+ Create playlist','+ Créer une playlist'),()=>setN(1))}
      </>,compare)
    case 'optimistic-ui':
      return stage(<div className="vd-row">
        <button type="button" disabled={busy} onClick={()=>{
          setBusy(true)
          if(on)setN(1-n)
          timer.current=window.setTimeout(()=>{if(!on)setN(1-n);setBusy(false)},800)
        }}>{n?'♥':'♡'} {t('Like','J’aime')} · {42+n}</button>
        <small aria-live="polite">{busy?t('Saving…','Envoi…'):'✓'}</small>
      </div>,toggle('800 ms',t('Instant','Immédiat')))
    case 'visual-hierarchy': case 'whitespace-breathing': {
      const spacing = id==='whitespace-breathing'
      return stage(<div className="vd-tile" style={{display:'grid',gap:spacing?space:on?7:0}}>
        <span style={{opacity:on?.72:1}}>{sub}</span>
        <span style={{fontSize:on&&!spacing?21:13,fontWeight:on?750:400}}>{title}</span>
        <span style={{color:on?'var(--highlight)':undefined}}>{t('Discover','Découvrir')} →</span>
      </div>,spacing?slider(t('Spacing','Espacement')):compare)
    }
    case 'focus-ring':
      return stage(<>
        <input ref={focus} placeholder={t('First name','Prénom')} aria-label={t('First name','Prénom')}
          style={{outline:on?undefined:'none'}}/>
        <input placeholder={t('City','Ville')} aria-label={t('City','Ville')} style={{outline:on?undefined:'none'}}/>
        <small>Tab ⇥</small>
      </>,<Compare locale={locale} on={on} change={v=>{setOn(v);focus.current?.focus()}}/>)
    case 'responsive-breakpoints':
      return stage(<div style={{width:n+'%',margin:'auto',display:'grid',gap:4,
        gridTemplateColumns:'repeat('+(n<48?1:n<75?2:4)+',1fr)'}}>
        {items.map((_,i)=><b className="vd-tile" key={i} style={{padding:4,textAlign:'center'}}>0{i+1}</b>)}
      </div>,<label className="vd-row" style={{width:'100%'}}>
        {n<48?t('Phone','Mobile'):n<75?t('Tablet','Tablette'):t('Desktop','Bureau')}
        <input type="range" min="30" max="100" value={n} onChange={e=>setN(+e.target.value)}/>{n}%
      </label>)
    default:return <DemoFallback locale={locale}/>
  }
}
