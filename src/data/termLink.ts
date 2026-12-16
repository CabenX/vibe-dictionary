/** Deep link to one term: `?term=<id>`. */
export const linkedTermId = () => new URLSearchParams(window.location.search).get('term')

export const termUrl = (id: string) =>
  `${window.location.origin}${window.location.pathname}?term=${encodeURIComponent(id)}`
