import type { DomainId, Locale, LocaleCatalog, Manifest } from '../types/dictionary'
import { searchCatalog } from './search.mjs'

const catalogs = new Map<Locale, LocaleCatalog>()

async function fetchData<T>(file: string): Promise<T> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/${file}`)
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`)
  return response.json() as Promise<T>
}

export const loadManifest = () => fetchData<Manifest>('manifest.json')

export async function loadCatalog(locale: Locale): Promise<LocaleCatalog> {
  let catalog = catalogs.get(locale)
  if (!catalog) {
    catalog = await fetchData<LocaleCatalog>(`${locale}.json`)
    catalogs.set(locale, catalog)
  }
  return catalog
}

export function searchTerms(catalog: LocaleCatalog, query: string, domainFilter?: DomainId) {
  return searchCatalog(catalog, query, catalog.locale, domainFilter)
}
