// const { fade, shamisen, acid303, marimba, reese, supersawPad, supersawLead, subSine, stereoVoice, tr909Kit, tr909Kick, tr909Snare, tr909Clap, tr909Hats, tr909OpenHat, tr909Ride, tr909Crash, noiseHit, whiteRiser, pinkWind, pulseLead, pulsePluck, gm_epianoPluck, gm_epianoStab, gm_synthBass1, gm_synthBass2, gm_vibraphone, gm_padWarm, gm_synthStrings, gm_nylonGuitar, gm_twangGuitar, gm_tremoloGuitar, hm2Guitar, hm2GuitarMesa, gm_whistle, gm_harmonica, gm_trumpet, gm_choir, gm_celesta, gm_tubularBells } = await import('https://cdn.jsdelivr.net/gh/SantiagoRivera92/strudel-signatures@main/signatures.js')

// Boss HM-2 Full Rig NAM captures (Tone3000, amrinbastomi), pre-rendered to
// 48 kHz multisamples. `hm2Guitar` = BHM2_5150 (brighter), `hm2GuitarMesa` =
// BHM2_5150_MESA4X12OS (bigger/darker cabinet).
const hm2SampleMap = {
  E2: 'e2.wav', A2: 'a2.wav', D3: 'd3.wav', G3: 'g3.wav', C4: 'c4.wav',
  F4: 'f4.wav', 'A#4': 'as4.wav', 'D#5': 'ds5.wav', 'G#5': 'gs5.wav', 'C#6': 'cs6.wav',
}
if (globalThis.samples) {
  globalThis.samples({ hm2_guitar: hm2SampleMap }, new URL('samples/hm2/5150/', import.meta.url).href)
  globalThis.samples({ hm2_guitar_mesa: hm2SampleMap }, new URL('samples/hm2/mesa/', import.meta.url).href)
}

export const fade = saw => (start, end, mult, section, pat) =>
  pat.gain(saw.range(start, end).slow(section).mul(mult))

export const pulsePluck = x => x.sound("pulse")
  .attack(0.001).decay(0.045).sustain(0).release(0.025).velocity(0.32)

export const shamisen = x => x.sound("gm_shamisen")
  .attack(0.001).decay(0.16).sustain(0.18).release(0.06)
  .superimpose(y => pulsePluck(y))
  .hpf(280).lpf(6500)
  .superimpose(x => x.sound("sawtooth")
    .hpf(2500).lpf(12000).clip(0.4).postgain(0.25))

export const acid303 = x => x.sound("sawtooth").clip(0.8)
  .attack(0.004).decay(0.14).sustain(0.2).release(0.03)
  .ftype("24db").lpq(9)
  .lpenv(globalThis.mini("[3 1 1.5 1 3.5 1 2 1 1 3 1 1.5 4 1 2.5 1]")).lpd(0.1)
  .velocity(globalThis.mini("[1 .65 .75 .6 1 .65 .8 .6 .7 1 .6 .75 1 .65 .85 .7]"))
  .distort(1.2).hpf(220).orbit(3).room(0.25).roomsize(2)

export const marimba = (x, bpm = 132) => x.sound("gm_marimba").clip(0.5)
  .hpf(250).lpf(3500)
  .delay(0.25).delaytime(60 / bpm * 0.75).delayfeedback(0.35)

export const supersawPad = x => x.sound("supersaw")
  .unison(5).spread(0.65).detune(0.22)
  .attack(0.12).release(0.5).hpf(350)
  .room(0.6).roomsize(7)

export const supersawLead = x => x.sound("supersaw")
  .unison(3).spread(0.95).detune(0.18)
  .attack(0.004).decay(0.35).sustain(0.25).release(0.09)
  .hpf(250)

export const subSine = x => x.sound("sine")
  .attack(0.005).decay(0.15).sustain(0.75).release(0.04)
  .hpf(30).lpf(150).shape(0.2).orbit(2)

export const stereoVoice = (stack, sound, spread = 0.38, det = 30, level = 1) => x => stack(
  x.add(globalThis.note(-det / 200)).apply(sound)
    .fmap(v => ({ ...v, pan: Math.max(0, Math.min(1, (typeof v.pan === 'number' ? v.pan : 0.5) - spread)) }))
    .postgain(level),
  x.add(globalThis.note(det / 200)).apply(sound)
    .fmap(v => ({ ...v, pan: Math.max(0, Math.min(1, (typeof v.pan === 'number' ? v.pan : 0.5) + spread)) }))
    .postgain(level)
)

export const tr909Kit = x => x.bank("RolandTR909")
export const tr909Kick = x => x.bank("RolandTR909").hpf(28).lpf(9500).shape(0.35)
export const tr909Snare = x => x.bank("RolandTR909").hpf(180).lpf(6500).room(0.15)
export const tr909Clap = x => x.bank("RolandTR909").hpf(220).lpf(9000).room(0.15).pan(0.42)
export const tr909Hats = x => x.bank("RolandTR909").hpf(6000).lpf(9500)
export const tr909OpenHat = x => x.bank("RolandTR909").hpf(5000).lpf(10000)
export const tr909Ride = x => x.bank("RolandTR909").hpf(4000).lpf(10000)
export const tr909Crash = x => x.bank("RolandTR909").hpf(2500).room(0.2)

export const noiseHit = (d, lo, hi) => x => x.sound("white")
  .attack(0.001).decay(d).sustain(0).release(0.02).hpf(lo).lpf(hi)

export const whiteRiser = x => x.sound("white")
  .attack(0.05).hpf(300).lpf(9000).room(0.3)

export const pinkWind = x => x.sound("pink")
  .attack(0.4).release(0.6).hpf(250).room(0.6)

export const pulseLead = x => x.sound("pulse").clip(0.85).hpf(300).lpf(2500)

export const gm_epianoPluck = x => x.sound("gm_epiano1").clip(0.6)
export const gm_epianoStab = x => x.sound("gm_epiano2").decay(0.2).sustain(0).lpf(2800)
export const gm_synthBass1 = x => x.sound("gm_synth_bass_1")
  .lpq(12).lpenv(3).lpdecay(0.12).decay(0.14).sustain(0.4).release(0.04)
export const gm_synthBass2 = x => x.sound("gm_synth_bass_2").lpf(1100).clip(0.45)
export const gm_vibraphone = x => x.sound("gm_vibraphone")
  .attack(0.02).release(0.2).lpf(3000)
export const gm_padWarm = x => x.sound("gm_pad_warm")
  .attack(0.15).release(0.5).lpf(1800).orbit(2)
export const gm_synthStrings = x => x.sound("gm_synth_strings_1")
  .lpf(1600).attack(0.03).release(0.5).orbit(2)
export const gm_nylonGuitar = x => x.sound("gm_acoustic_guitar_nylon").clip(0.55)
  .hpf(240).lpf(6000).pan(0.22).room(0.25)
export const gm_twangGuitar = x => x.sound("gm_electric_guitar_clean").clip(0.55)
  .hpf(400).shape(0.2).pan(0.75).orbit(4)
export const gm_tremoloGuitar = x => x.sound("gm_electric_guitar_clean").clip(0.18)
  .hpf(500).lpf(4200).room(0.5).pan(0.32)
export const hm2Guitar = x => x.sound("hm2_guitar")
  .clip(1).release(0.04)
export const hm2GuitarMesa = x => x.sound("hm2_guitar_mesa")
  .clip(1).release(0.04)
export const gm_whistle = x => x.sound("gm_whistle").vib(5.5).vibmod(0.25)
  .attack(0.02).release(0.15).hpf(500).lpf(7000).room(0.6).size(5).orbit(3).postgain(0.86)
export const gm_harmonica = x => x.sound("gm_harmonica").vib(6).vibmod(0.35)
  .attack(0.02).release(0.1).hpf(350).lpf(4500).shape(0.15)
  .room(0.45).size(4).orbit(3).pan(0.38)
export const gm_trumpet = x => x.sound(globalThis.mini("gm_trumpet:0"))
  .attack(0.04).decay(0.1).sustain(0.55).release(0.08).clip(0.88)
  .postgain(2.8).transpose(-12).vib(5).vibmod(0.18)
  .pan(0.68).room(0.35).size(5).orbit(3)
export const gm_choir = x => x.sound(globalThis.mini("gm_choir_aahs:2"))
  .attack(0.05).release(0.4).hpf(300).lpf(5500).room(0.7).pan(0.3)
export const gm_celesta = x => x.sound("gm_celesta")
  .hpf(700).lpf(8000).room(0.6).pan(0.72)
export const gm_tubularBells = x => x.sound("gm_tubular_bells")
  .hpf(250).room(0.8)

export const reese = x => x.sound("sawtooth")
  .decay(0.18).sustain(0.55).release(0.05)
  .hpf(100).lpq(3).shape(0.3).orbit(2)
  .superimpose(y => y.add(globalThis.note(0.15)).pan(0.75)
    .stack(y.add(globalThis.note(-0.15)).pan(0.25)))
