import type { DemoSpec } from '../../types/dictionary'
let context: AudioContext | undefined
let stopActive: (() => void) | undefined
const tau = Math.PI * 2
const sin = (hz: number, t: number) => Math.sin(tau * hz * t)
const clamp = (x: number) => Math.min(1, Math.max(0,x))
const pulse = (t: number, duration: number, attack = .008) =>
  clamp(t / attack) * clamp((duration - t) / .055)

function synth(id: string, t: number, noise: number, after: boolean) {
  const beat = t % .5
  const p = t % 1
  const note = [220,330,440,392,294,330,262,196][Math.floor(t * 2)]
  const lead = (sin(note,beat) + .3*sin(note*2,beat)) * pulse(beat,.31)
  const pad = (sin(165,t)+sin(220,t)+sin(330,t)) / 3
  const drum = sin(330,p) * Math.exp(-10*p) * clamp(p*500)
  switch(id) {
    case 'sidechain-compression':
      return pad * (after ? .11+.89*clamp((beat-.19)/.27)*clamp((.5-beat)/.025) : 1)
        + .43*(sin(390,beat)+.4*sin(780,beat))*pulse(beat,.18)
    case 'low-pass-filter': {
      let saw = 0
      for(let i=1;i<=38;i++) saw += sin(i*note,beat)/i
      return .45*saw*pulse(beat,.46)
    }
    case 'high-pass-filter': return .42*lead + .72*sin(55,t)
    case 'sibilance-deesser':
      return .38*lead + (after ? .025 : .32)*pulse(beat-.24,.16)*(.5*noise+sin(7000,t)+.45*sin(7280,t))
    case 'reverb-room': case 'delay-echo': return drum
    case 'dynamic-compression': return lead*(after ? .63 : p<.5 ? 1.15 : .07)
    case 'eq-mud-cut': return .46*pad+.33*lead+.55*(sin(298,t)+sin(302,t))
    case 'stereo-panning': return .7*lead
    case 'crossfade': {
      const mix = after ? clamp(.5-.95*Math.cos(Math.PI*t)) : +(t%2>=.5 && t%2<1.5)
      return pad*(1-mix) + mix*(sin(196,t)+sin(247,t)+sin(392,t))/3
    }
    case 'saturation-warmth': return .8*sin(220,t)
    case 'noise-gate': return .61*lead + .21*noise*(after ? pulse(beat,.31) : 1)
    case 'transient-shaping':
      return after ? drum+.38*noise*Math.exp(-65*p)*clamp(p*1000) : .6*sin(330,p)*pulse(p,.54,.23)
    case 'limiter-loudness': {
      const sample = lead*(.85+1.6*Math.exp(-12*beat))
      return after ? sample : .65*Math.max(-1,Math.min(1,sample*4))
    }
    case 'room-tone': return .43*lead + (after ? 1 : pulse(beat,.31))*(.07*noise+.08*sin(100,t))
    case 'j-cut': case 'l-cut': case 'smash-cut': {
      const cut = after && id==='j-cut' ? 1.25 : after && id==='l-cut' ? 2.75 : 2
      const a = id==='smash-cut' && !after ? clamp(2.5-t) : clamp((cut-t)*100)
      const b = id==='smash-cut' ? .5*noise+.75*sin(90,t) : .75*sin(660,t)
      return a*pad + (1-a)*b*pulse(t%.25,.22)
    }
    default: return 0
  }
}

// Both paths share a clock, including when a filter has a tail.
export function startSound(id: string, after: boolean, value: number, ended: () => void, offset=0) {
  stopActive?.()
  const ctx = context ??= new AudioContext()
  void ctx.resume()
  const master = ctx.createGain()
  const analyser = ctx.createAnalyser()
  analyser.fftSize = 2048
  master.gain.value = 0
  master.connect(ctx.destination)
  analyser.connect(master)
  const sources: AudioScheduledSourceNode[] = []
  const channels = [ctx.createGain(),ctx.createGain()]
  const filter = ctx.createBiquadFilter()
  const depth = ctx.createGain()
  const duration = 4
  const noise = Float32Array.from({length:ctx.sampleRate*duration},()=>Math.random()*2-1)
  const processedByNodes = ['low-pass-filter','high-pass-filter','eq-mud-cut','stereo-panning',
    'reverb-room','delay-echo','saturation-warmth'].includes(id)
  let dry: AudioBuffer | undefined
  for(const [index,channel] of channels.entries()) {
    const source = ctx.createBufferSource()
    if(!dry||!processedByNodes) {
      const buffer = ctx.createBuffer(1,noise.length,ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for(let i=0;i<data.length;i++) data[i] = synth(id,i/ctx.sampleRate,noise[i],!!index)
      source.buffer = buffer
      if(!index)dry=buffer
    } else source.buffer=dry
    source.loop = true
    sources.push(source)
    channel.gain.value = +(!!index===after)
    channel.connect(analyser)
    if(!index) {
      source.connect(channel)
      continue
    }
    switch(id) {
      case 'low-pass-filter': case 'high-pass-filter': case 'eq-mud-cut':
        filter.type = id==='eq-mud-cut' ? 'peaking' : id==='high-pass-filter' ? 'highpass' : 'lowpass'
        filter.frequency.value = id==='eq-mud-cut' ? 300 : id==='high-pass-filter' ? 180 : value
        filter.Q.value = id==='eq-mud-cut' ? 2.5 : .7
        filter.gain.value = -24
        source.connect(filter).connect(channel)
        break
      case 'stereo-panning': {
        const pan = ctx.createStereoPanner()
        const lfo = ctx.createOscillator()
        lfo.frequency.value = .5
        depth.gain.value = value/100
        lfo.connect(depth).connect(pan.pan)
        sources.push(lfo)
        source.connect(pan).connect(channel)
        break
      }
      case 'reverb-room': {
        const room = ctx.createConvolver()
        const impulse = ctx.createBuffer(2,ctx.sampleRate*2,ctx.sampleRate)
        for(let side=0;side<2;side++) {
          const samples = impulse.getChannelData(side)
          for(let i=0;i<samples.length;i++) samples[i]=(Math.random()*2-1)*(1-i/samples.length)**3
        }
        room.buffer = impulse
        const wet = ctx.createGain()
        wet.gain.value = 1.6
        source.connect(room).connect(wet).connect(channel)
        source.connect(channel)
        break
      }
      case 'delay-echo':
        source.connect(channel)
        for(let i=1;i<5;i++) {
          const delay = ctx.createDelay()
          delay.delayTime.value = i*.19
          const gain = ctx.createGain()
          gain.gain.value = .65**i
          const pan = ctx.createStereoPanner()
          pan.pan.value = i%2 ? -.75 : .75
          source.connect(delay).connect(gain).connect(pan).connect(channel)
        }
        break
      case 'saturation-warmth': {
        const shaper = ctx.createWaveShaper()
        shaper.curve = Float32Array.from({length:2049},(_,i)=>.72*Math.tanh(5*(i/1024-1)))
        shaper.oversample = '2x'
        source.connect(shaper).connect(channel)
        break
      }
      case 'limiter-loudness': {
        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -3
        limiter.ratio.value = 20
        limiter.attack.value = 0
        limiter.release.value = .08
        limiter.knee.value = 0
        source.connect(limiter).connect(channel)
        break
      }
      default: source.connect(channel)
    }
  }
  const start = ctx.currentTime
  for(const source of sources) {
    if(source instanceof AudioBufferSourceNode)source.start(start,offset)
    else source.start(start)
  }
  master.gain.linearRampToValueAtTime(.105,start+.025)
  function stop() {
    if(stopActive!==stop) return
    stopActive = undefined
    master.gain.setTargetAtTime(0,ctx.currentTime,.005)
    sources[0].onended = () => {
      for(const node of [...sources,...channels,master,analyser,depth,filter]) node.disconnect()
    }
    for(const source of sources) source.stop(ctx.currentTime+.035)
    ended()
  }
  stopActive = stop
  return { analyser, stop, elapsed:()=>ctx.currentTime-start+offset,
    update(enabled:boolean,amount:number) {
      channels.forEach((node,i)=>node.gain.setTargetAtTime(+(!!i===enabled),ctx.currentTime,.009))
      if(id==='low-pass-filter') filter.frequency.setTargetAtTime(amount,ctx.currentTime,.012)
      if(id==='stereo-panning') depth.gain.setTargetAtTime(amount/100,ctx.currentTime,.012)
    }
  }
}

export type Sound = ReturnType<typeof startSound>

export type Preset = Extract<DemoSpec, { kind: 'audio-preset' }>

// Parametric A/B for ParamDemo: two looping chains, one audible at a time. Shares the single active sound.
export function startPreset(spec: Preset, after: boolean, ended: () => void): Sound {
  stopActive?.()
  const ctx = context ??= new AudioContext()
  void ctx.resume()
  const master = ctx.createGain()
  const analyser = ctx.createAnalyser()
  analyser.fftSize = 2048
  master.gain.value = 0
  analyser.connect(master).connect(ctx.destination)
  const noise = Float32Array.from({ length: ctx.sampleRate }, () => Math.random() * 2 - 1)
  const nodes: AudioNode[] = [master, analyser]
  const chains = [spec.freqBefore, spec.freqAfter].map((freq, index) => {
    const note = spec.filterType ? spec.noteHz ?? 220 : freq
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    // Rich tone plus a little noise, so every filter has something to remove or boost.
    for (let i = 0; i < data.length; i++) {
      const t = i / ctx.sampleRate
      let saw = 0
      for (let h = 1; h <= 24 && h * note < ctx.sampleRate / 2; h++) saw += sin(h * note, t) / h
      data[i] = (.45 * saw + .18 * noise[i]) * pulse(t % .5, .46)
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    if (index) source.detune.value = spec.detune ?? 0
    const channel = ctx.createGain()
    channel.gain.value = +(!!index === after)
    if (spec.filterType) {
      const filter = ctx.createBiquadFilter()
      filter.type = spec.filterType
      filter.frequency.value = freq
      filter.gain.value = index ? spec.gainDb ?? 0 : 0
      source.connect(filter).connect(channel)
      nodes.push(filter)
    } else source.connect(channel)
    channel.connect(analyser)
    nodes.push(source, channel)
    return { source, channel }
  })
  const start = ctx.currentTime
  for (const { source } of chains) source.start(start)
  master.gain.linearRampToValueAtTime(.105, start + .025)
  function stop() {
    if (stopActive !== stop) return
    stopActive = undefined
    master.gain.setTargetAtTime(0, ctx.currentTime, .005)
    chains[0].source.onended = () => { for (const node of nodes) node.disconnect() }
    for (const { source } of chains) source.stop(ctx.currentTime + .035)
    ended()
  }
  stopActive = stop
  return { analyser, stop, elapsed: () => ctx.currentTime - start,
    update(enabled: boolean) {
      chains.forEach(({ channel }, i) => channel.gain.setTargetAtTime(+(!!i === enabled), ctx.currentTime, .009))
    },
  }
}
