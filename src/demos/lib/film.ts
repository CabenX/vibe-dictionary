import { paint } from './Controls'

const clamp = (x:number)=>Math.max(0,Math.min(1,x))
const smooth = (x:number)=>clamp(x)**2*(3-2*clamp(x))
export function drawFilm(canvas:HTMLCanvasElement,id:string,t:number,on:boolean,value:number,fr:boolean) {
  const {c,red,fg,bg}=paint(canvas)
  const u=t/4
  const cut=t>=2
  function rect(x:number,y:number,w:number,h:number,color:string) {
    c.fillStyle=color
    c.fillRect(x,y,w,h)
  }
  function dot(x:number,y:number,r:number,color:string) {
    c.fillStyle=color
    c.beginPath()
    c.arc(x,y,r,0,Math.PI*2)
    c.fill()
  }
  function label(text:string,x:number,y:number,color:string,size=12) {
    c.fillStyle=color
    c.font='600 '+size+'px sans-serif'
    c.fillText(text,x,y)
  }
  function clip(x:number,y:number,w:number,h:number) {
    c.beginPath()
    c.rect(x,y,w,h)
    c.clip()
  }
  function landscape(night=false) {
    const sky=c.createLinearGradient(0,0,0,126)
    sky.addColorStop(0,night?'#192847':'#f77d54')
    sky.addColorStop(1,night?'#9cadd2':'#ffe6a5')
    c.fillStyle=sky
    c.fillRect(-20,-20,440,185)
    dot(285,42,24,night?'#e7ebff':'#fff3bb')
    for(let i=0;i<3;i++) {
      c.beginPath()
      c.moveTo(-20,165)
      for(let x=-20;x<=420;x+=4) {
        c.lineTo(x,79+i*21+15*Math.sin(x*.021+i*2)+7*Math.sin(x*.056+i)+3*Math.cos(.14*x))
      }
      c.lineTo(420,165)
      c.fillStyle=(night?['#516592','#343a64','#151e36']:['#d56341','#973e36','#442738'])[i]
      c.fill()
    }
  }
  function subject(x:number,y:number) {
    dot(x,y+53,30,'#202537')
    dot(x,y,18,'#251e2f')
    dot(x+5,y+4,14,'#ffc397')
    dot(x+12,y+2,2,'#262234')
    rect(x-12,y+18,33,8,'#ed4d35')
    rect(x-10,y+23,9,28,'#ed4d35')
  }
  function timeline() {
    const audioCut=on&&id==='j-cut'?1.25:on&&id==='l-cut'?2.75:2
    rect(0,96,400,48,bg)
    ;[2,audioCut].forEach((time,i)=>{
      const y=100+i*21
      label(i?fr?'Son':'Sound':fr?'Image':'Video',8,y+13,fg)
      rect(56,y,83*time,17,'#a43d27')
      rect(56+83*time,y,332-83*time,17,'#304b87')
      label('A',63,y+13,'white')
      label('B',63+83*time,y+13,'white')
    })
    rect(55+332*u,97,2,47,fg)
  }

  c.save()
  switch(id) {
    case 'j-cut':case 'l-cut':
      landscape(cut)
      subject(cut?255-12*t:78+18*t,44)
      timeline()
      break
    case 'jump-cut':
      landscape()
      subject(35+330*(on?Math.floor(u*5)/5:u),71+3*Math.sin(20*t))
      break
    case 'smash-cut':
      landscape()
      c.globalAlpha=on?+cut:smooth(t-1.5)
      rect(0,0,400,144,'#281a30')
      for(let i=0;i<24;i++) {
        c.save()
        c.translate(200,72)
        c.rotate(i*2.4)
        rect(10+((t*280+i*13)%135),-3,95,6,i%2?'#ffcd56':red)
        c.restore()
      }
      if(on&&cut&&t<2.1)rect(0,0,400,144,'#fff2cd')
      break
    case 'whip-pan': {
      const travel=on?smooth((t-1.68)/.64):+cut
      const samples=travel>0&&travel<1?10:1
      for(let i=0;i<samples;i++) {
        const shift=400*travel+(i-4.5)*Math.sin(travel*Math.PI)*6
        c.globalAlpha=1/(i+1)
        for(let side=0;side<2;side++) {
          c.save()
          c.translate(400*side-shift,0)
          clip(0,0,400,144)
          landscape(!!side)
          subject(side?260:110,69)
          c.restore()
        }
      }
      break
    }
    case 'ken-burns': {
      const k=on?smooth(u):0
      c.translate(-133*k,-15*k)
      c.scale(1+.48*k,1+.48*k)
      landscape()
      break
    }
    case 'easing-curves': case 'speed-ramp': {
      const curve=(x:number)=>!on?x:id==='speed-ramp'?.22*x+.78*smooth((x-.28)/.46):1-(1-x)**4
      for(let i=0;i<2;i++) {
        const y=36+i*72
        label(i?id==='speed-ramp'?fr?'Variation':'Ramp':'Ease-out':fr?'Linéaire':'Linear',12,y+4,fg)
        rect(84,y,212,1,fg)
        dot(84+212*(i?curve(u):u),y,10,i?red:fg)
        c.strokeStyle=i?red:fg
        c.lineWidth=2
        c.beginPath()
        for(let j=0;j<=60;j++) c.lineTo(321+j,y+24-48*(i?curve(j/60):j/60))
        c.stroke()
        dot(321+60*u,y+24-48*(i?curve(u):u),3,fg)
      }
      break
    }
    case 'match-cut':
      if(!cut) landscape()
      else {
        rect(0,0,400,144,'#293348')
        c.translate(on?285:100,on?42:78)
        dot(0,0,24,'#fff3bb')
        c.rotate(t*3)
        for(let i=0;i<8;i++){c.rotate(Math.PI/4);rect(-1,4,2,17,'#293348')}
        dot(0,0,6,'#e25b3c')
      }
      break
    case 'aspect-ratio-letterbox': {
      const width=144*[16/9,2.39,9/16][value]
      rect(0,0,400,144,'#101011')
      clip(200-width/2,0,width,144)
      landscape()
      subject(180+40*u,68)
      break
    }
    case 'rule-of-thirds':
      landscape()
      subject(on?400/3:200,(on?46:96)+Math.sin(t*3))
      if(on)for(let i=1;i<=2;i++){
        rect(i*400/3,0,1,144,'#fffd')
        rect(0,i*48,400,1,'#fffd')
      }
      break
    case 'color-grading-lut':
      landscape()
      subject(92+90*u,68)
      c.save()
      clip(0,0,on?4*value:400,144)
      c.filter='saturate(30%) contrast(55%) brightness(125%)'
      landscape()
      subject(92+90*u,68)
      c.restore()
      if(on)rect(4*value-1,0,2,144,'white')
      break
    case 'rack-focus':
      c.filter=on?'none':'blur(8px)'
      landscape()
      c.filter=on?'blur(9px)':'none'
      subject(116+6*Math.sin(t*2),69)
      break
    case 'motion-blur': {
      landscape(true)
      const x=(time:number)=>200-160*Math.cos(2*Math.PI*time)
      if(on)for(let i=16;i>0;i--){
        c.globalAlpha=(17-i)/100
        dot(x(t-i*.004),76,15,'#ffb247')
      }
      c.globalAlpha=1
      dot(x(on?t:Math.floor(t*15)/15),76,15,'#ffb247')
      break
    }
    case 'lower-third':
      landscape()
      subject(280,62)
      c.translate(on?205*(smooth(t/.6)-smooth((t-3.4)/.6)-1):0,0)
      rect(0,83,194,48,bg)
      rect(0,83,6,48,red)
      label('Alex Martin',16,103,fg,16)
      label(fr?'Photographe':'Photographer',16,121,fg)
      break
  }
  c.restore()
  if(id!=='j-cut'&&id!=='l-cut')rect(0,141,400*u,3,red)
}
