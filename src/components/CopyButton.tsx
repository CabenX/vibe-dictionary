import { useEffect, useState } from 'react'

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

type Props = { text: string; label: string; done: string; className?: string }

export function CopyButton({ text, label, done, className = 'btn' }: Props) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(id)
  }, [copied])

  return (
    <button type="button" className={className} data-done={copied || undefined}
      onClick={async () => setCopied(await writeClipboard(text))}>
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  )
}
