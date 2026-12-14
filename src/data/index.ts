import type { DomainId, Locale, TermEntry } from '../types/dictionary.ts'
import { DOMAINS } from './domains.ts'
import { searchCatalog } from './search.mjs'
import { AUDIO_TERMS } from './terms/audio.ts'
import { GAMEDEV_TERMS } from './terms/gamedev.ts'
import { VIDEO_TERMS } from './terms/video.ts'
import { WEB_UI_TERMS } from './terms/web-ui.ts'

export { DOMAINS }
export const ALL_TERMS: TermEntry[] = [
  ...WEB_UI_TERMS, ...AUDIO_TERMS, ...VIDEO_TERMS, ...GAMEDEV_TERMS,
]

export function searchTerms(query: string, locale: Locale = 'en', domainFilter?: DomainId) {
  return searchCatalog({ terms: ALL_TERMS, domains: DOMAINS }, query, locale, domainFilter)
}
