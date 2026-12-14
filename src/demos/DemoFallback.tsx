import type { Locale } from '../types/dictionary'

export type DemoProps = { demoId: string; locale: Locale }

export function DemoFallback({ locale }: Pick<DemoProps, 'locale'>) {
  return <p>{locale === 'fr' ? 'Démo indisponible.' : 'Demo unavailable.'}</p>
}
