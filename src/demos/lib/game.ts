import { paint } from './Controls'

const clamp=(x:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,x))
export function createGame(canvas:HTMLCanvasElement,id:string,on:boolean,fr:boolean) {
  const {c,red,fg,bg}=paint(canvas)
  const t=(en:string,french:string)=>fr?french:en
  const ground=114
  let clock=0, frame=0, previous=performance.now(), held=false, direction=0
  let x=38,y=ground,vx=0,vy=0, target=300,targetY=72, camera=0
  let event=-10, buffer=-1, lastGround=0, reverse=1, scroll=0, health=8
  let message='', messageUntil=0, landed=false, nextDamage=0
  const coyote=id==='coyote-time'
  const buffering=id==='input-buffering'
  const air=id==='air-control'
  const responsive=id==='responsive-controls'
  const inputDelay=on?0:100
  const dashDuration=280
  let pressedAt=-Infinity, responseMs=0, dashFrom=80, dashTo=320
  if(buffering){x=200;y=15}
  if(air||id==='variable-jump')x=air?90:200
  if(id==='camera-damping'||id==='lerp-smoothing'){x=90;y=72}
  function say(text:string,duration=.6){message=text;messageUntil=clock+duration}
  function rect(x:number,y:number,w:number,h:number,color=fg) {
    c.fillStyle=color
    c.fillRect(x,y,w,h)
  }
  function dot(x:number,y:number,r:number,color:string) {
    c.fillStyle=color
    c.beginPath()
    c.arc(x,y,r,0,Math.PI*2)
    c.fill()
  }
  function label(text:string,x=12,y=19,color=fg) {
    c.font='600 12px sans-serif'
    c.fillStyle=color
    c.fillText(text,x,y)
  }
  function actor(cx:number,feet:number,color=fg,facing=1) {
    rect(cx-9,feet-25,18,19,color)
    rect(cx-7,feet-6,5,6,color)
    rect(cx+2,feet-6,5,6,color)
    rect(cx+facing*4-2,feet-21,4,4,bg)
  }
  function world(offset=0,depth=false) {
    for(let i=0;i<3;i++){
      c.globalAlpha=.07+i*.065
      const step=88-i*19
      const drift=offset*(depth?[.18,.52,1][i]:1)
      for(let k=-2;k<13;k++) {
        const left=k*step-drift%step
        const height=77-24*i
        rect(left,ground-height,step*.59,height)
        rect(left+6,ground-height-7,step*.26,7)
      }
    }
    c.globalAlpha=1
    rect(0,ground,400,4)
  }
  function jump() {
    vy=buffering?-280:-335
    landed=false
    buffer=-1
    lastGround=-5
  }
  function press(px?:number,py?:number,dir=0) {
    held=true
    direction=dir
    if(coyote){
      if((x<146&&y===ground)||(on&&clock-lastGround<=.12)) {
        const late=x>=146
        jump()
        if(late)say(t('Grace jump','Saut de grâce'))
      } else if(vy>=0)say(t('Too late','Trop tard'))
    } else if(buffering) {
      if(y>=ground)jump()
      else if(on){buffer=clock+.18;say(t('Queued','En attente'),.18)}
      else say(t('Ignored','Ignoré'))
    } else if(air||id==='variable-jump'){
      if(y>=ground&&!dir){jump();vx=air?(x>210?-125:125):0}
      else if(air&&on&&dir)vx=dir*145
      else if(air&&on&&px!==undefined)vx=px<x?-165:165
    } else if(responsive) {
      const now=performance.now()
      if(now-pressedAt<inputDelay+dashDuration)return
      if(Number.isFinite(pressedAt)) {
        const previousStart=dashFrom
        dashFrom=dashTo
        dashTo=previousStart
      }
      pressedAt=now
      responseMs=0
    } else if(id==='parallax-scrolling')reverse*=-1
    else if(id==='lerp-smoothing'||id==='camera-damping'){
      target=px??(target>200?70:330)
      targetY=py??(targetY>72?45:98)
    } else {
      event=clock
      x=px??200
      y=py??76
      health=8
      nextDamage=clock
    }
  }

  function platformer(dt:number) {
    if(coyote) {
      rect(0,ground,146,22)
      rect(218,ground,182,22)
      x+=134*dt
      if(x<146&&y===ground&&vy===0)lastGround=clock
      if(on&&x>=146&&clock-lastGround<=.12)rect(146,ground,16,3,red)
      if(y>158||x>378){x=24;y=ground;vy=0;messageUntil=0}
    } else {
      rect(0,ground,400,6)
      if(air){
        if(y<ground&&on&&direction)vx=clamp(vx+direction*800*dt,-260,260)
        x=clamp(x+vx*dt,12,388)
      }
    }
    if(id==='variable-jump'&&on&&!held&&vy< -110)vy=-110
    const gravity=buffering?510:750
    vy+=gravity*dt
    y+=vy*dt
    if((!coyote||x<146||x>=218)&&y>=ground&&vy>=0) {
      y=ground
      vy=0
      vx=0
      if(buffering) {
        if(buffer>=clock){jump();say(t('Buffered jump','Saut mémorisé'))}
        else if(!landed){landed=true;lastGround=clock}
        else if(clock-lastGround>.6){landed=false;y=15}
      }
    }
    if(buffering&&on&&vy>0&&y<ground&&y>65)rect(178,ground-3,44,3,red)
    actor(x,y)
    const hint=coyote?t('Jump just past the edge · 120 ms','Saute juste après le bord · 120 ms'):
      buffering?t('Jump just before landing','Saute juste avant le contact'):
      air?t('Jump, then steer ← →','Saute puis dirige-toi ← →'):t('Tap or hold','Appui court ou long')
    if(clock>messageUntil)label(hint)
  }

  function impact(age:number) {
    world()
    const hit=age-.25
    const freeze=on&&id==='hitstop'?.07:0
    const travel=clamp((age-Math.min(freeze,Math.max(0,hit)))/.25,0,2)
    const fist=135+70*(1-Math.abs(1-travel))
    const offset=id==='knockback'&&on&&hit>0?116*(1-Math.exp(-5*hit)):0
    const enemy=213+offset
    actor(122,ground)
    rect(128,96,fist-128,6)
    rect(fist-4,92,10,13)
    if(hit>=0&&hit<freeze)rect(182,65,56,48,'#ffc450')
    actor(enemy,ground,red,-1)
    if(id==='hitbox-hurtbox'&&on){
      c.lineWidth=2
      c.strokeStyle='#159762'
      c.strokeRect(enemy-11,ground-28,22,29)
      c.strokeStyle='#ef3023'
      c.strokeRect(fist-6,89,16,19)
      label(fist+10>=enemy-11?t('Contact','Contact'):t('Out of reach','Hors de portée'))
    }
    if(id==='hitstop'&&on&&hit>=0&&hit<.6)label('70 ms')
  }

  function draw(now:number) {
    const dt=clamp((now-previous)/1000,0,.05)
    previous=now
    clock+=dt
    const age=clock-event
    c.clearRect(0,0,400,144)
    c.save()
    switch(id){
      case 'coyote-time':case 'input-buffering':case 'variable-jump':case 'air-control':
        platformer(dt)
        break
      case 'hitstop':case 'knockback':case 'hitbox-hurtbox':
        impact(age)
        break
      case 'responsive-controls': {
        const pressed=Number.isFinite(pressedAt)
        const elapsed=Math.max(0,now-pressedAt)
        const progress=pressed?clamp((elapsed-inputDelay)/dashDuration,0,1):0
        world()
        actor(dashFrom+(dashTo-dashFrom)*progress,ground,fg,dashTo>dashFrom?1:-1)
        if(!pressed)label(t('Press Dash to test the controls','Appuie sur Bondir pour tester'))
        else if(progress===0)label(t('Input received · waiting','Commande reçue · en attente'),12,19,red)
        else {
          if(!responseMs)responseMs=Math.max(1,Math.round(elapsed))
          label(t('Input to motion: ','Appui → mouvement : ')+responseMs+' ms')
          label(t('Added delay: ','Délai ajouté : ')+inputDelay+' ms',12,37)
        }
        break
      }
      case 'screen-shake': {
        const strength=on?18*Math.max(0,1-age*1.7)**2:0
        c.translate(strength*Math.sin(age*153),strength*Math.cos(age*111))
        world()
        actor(200,ground)
        if(age<.3)dot(200,80,32*(1-age/.3),red)
        break
      }
      case 'squash-and-stretch': {
        const phase=(clock-(event<0?0:event))%1
        const height=73*4*phase*(1-phase)
        const scale=on?1+.3*Math.abs(2*phase-1)-.74*Math.exp(-height/8):1
        rect(0,ground,400,3)
        c.translate(200,ground-height)
        c.scale(1/scale,scale)
        dot(0,-14,14,red)
        break
      }
      case 'camera-damping':case 'lerp-smoothing': {
        const cameraMode=id==='camera-damping'
        const k=cameraMode?1-Math.exp(-6*dt):on?1-Math.exp(-api.rate*dt):1
        const dx=target-x
        x+=dx*k
        y+=(targetY-y)*k
        if(cameraMode) {
          camera=on?camera+(x-200+dx*.32-camera)*(1-Math.exp(-4*dt)):x-200
          world(camera,true)
          rect(199,28,2,86,red)
        }
        dot(target-camera,targetY,12,red)
        dot(target-camera,targetY,8,bg)
        dot(x-camera,y,7,fg)
        label(t('Tap a destination','Touche une destination'))
        break
      }
      case 'telegraphing': {
        world()
        const cycle=clock%2
        const warning=on&&cycle>=1&&cycle<1.7
        const attacking=cycle>=1.7&&cycle<1.9
        actor(warning?272:253,ground,red,-1)
        if(warning){label('!',265,72,red);rect(145,110,93,4,red)}
        if(attacking)rect(155,97,96,10,red)
        const dodge=age<.4
        actor(dodge?100:170,ground)
        if(attacking)say(dodge?t('Dodged','Esquivé'):t('Hit','Touché'),.3)
        break
      }
      case 'invincibility-frames':
        world()
        rect(179,104,42,10,red)
        if(age<1.6&&clock>=nextDamage&&health>0){
          health--
          nextDamage=clock+(on?.8:.16)
        }
        if(!on||age>=1.6||Math.floor(age*12)%2===0)actor(age<1.6?200:110,ground)
        for(let i=0;i<8;i++)rect(16+i*19,13,16,8,i<health?red:fg)
        label(health+' / 8',180)
        break
      case 'parallax-scrolling':
        scroll+=dt*reverse*110
        world(scroll,on)
        actor(192,ground)
        break
      case 'particle-burst':
        if(age<.12)dot(x,y,10,red)
        if(on&&age<1)for(let i=0;i<52;i++){
          const speed=55+i*13%140
          c.globalAlpha=1-age
          dot(x+age*speed*Math.cos(i*2.4),y+age*(speed*Math.sin(i*2.4)-65)+170*age**2,2+i%3,i%2?fg:red)
        }
        else if(age>=1)label(t('Tap anywhere','Touche le décor'),150,74)
        break
    }
    if(clock<messageUntil)label(message,12,19,red)
    c.restore()
    frame=requestAnimationFrame(draw)
  }
  const api={press,rate:7,release(){held=false;direction=0},dispose(){cancelAnimationFrame(frame)}}
  draw(previous)
  return api
}
