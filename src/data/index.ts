import type { DomainId, Locale, TermEntry } from '../types/dictionary.ts'
import { DOMAINS } from './domains.ts'
import { searchCatalog } from './search.mjs'
import { lighting3dTerms } from './terms/3d-lighting.ts'
import { aiAgentsTerms } from './terms/ai-agents.ts'
import { AUDIO_TERMS } from './terms/audio.ts'
import { copyProductTerms } from './terms/copy-product.ts'
import { engineeringTerms } from './terms/engineering.ts'
import { GAMEDEV_TERMS } from './terms/gamedev.ts'
import { motionUiTerms } from './terms/motion-ui.ts'
import { typographyTerms } from './terms/typography.ts'
import { VIDEO_TERMS } from './terms/video.ts'
import { WEB_UI_TERMS } from './terms/web-ui.ts'

export { DOMAINS }
export const ALL_TERMS: TermEntry[] = [
  ...WEB_UI_TERMS, ...aiAgentsTerms, ...AUDIO_TERMS, ...VIDEO_TERMS, ...GAMEDEV_TERMS,
  ...typographyTerms, ...lighting3dTerms, ...motionUiTerms, ...engineeringTerms, ...copyProductTerms,
]

export function searchTerms(query: string, locale: Locale = 'en', domainFilter?: DomainId) {
  return searchCatalog({ terms: ALL_TERMS, domains: DOMAINS }, query, locale, domainFilter)
}
