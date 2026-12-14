import type { DomainMeta } from '../types/dictionary.ts'

export const DOMAINS: DomainMeta[] = [
  {
    id: 'web-ui',
    name: { en: 'Web / UI-UX', fr: 'Web / UI-UX' },
    tagline: { en: 'Describe a web interface.', fr: 'Décris une interface web.' },
    searchAliases: {
      en: ['website', 'web app', 'user interface', 'web design', 'ui', 'ux'],
      fr: ['site internet', 'site web', 'application web', 'interface utilisateur', 'maquette'],
    },
    icon: 'monitor',
  },
  {
    id: 'audio',
    name: { en: 'Audio / Sound Design', fr: 'Audio / Design sonore' },
    tagline: { en: 'Describe the sound you want.', fr: 'Décris le son que tu veux.' },
    searchAliases: {
      en: ['sound', 'music', 'podcast', 'mixing'],
      fr: ['son', 'musique', 'podcast', 'mixage'],
    },
    icon: 'audio-waveform',
  },
  {
    id: 'video',
    name: { en: 'Video / Editing', fr: 'Vidéo / Montage' },
    tagline: { en: 'Describe how a video should look and flow.', fr: 'Décris le rendu et le rythme d’une vidéo.' },
    searchAliases: {
      en: ['video editing', 'youtube', 'film', 'clip', 'footage'],
      fr: ['montage vidéo', 'youtube', 'film', 'clip', 'rushes'],
    },
    icon: 'film',
  },
  {
    id: 'gamedev',
    name: { en: 'Game Development', fr: 'Développement de jeux' },
    tagline: { en: 'Describe how a game should play.', fr: 'Décris les sensations et les mécaniques d’un jeu.' },
    searchAliases: {
      en: ['game', 'video game', 'gameplay', 'platformer'],
      fr: ['jeu', 'jeu vidéo', 'gameplay', 'jeu de plateforme'],
    },
    icon: 'gamepad-2',
  },
]
