import { useState } from 'react'
import { languageTag, type Strings } from '../i18n'
import type { FlatTermMedia, Locale } from '../types/dictionary'

type Props = { media: FlatTermMedia; labels: Strings['media']; locale: Locale }

function timestamp(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export function MediaExample({ media, labels, locale }: Props) {
  const [playing, setPlaying] = useState(false)
  const end = media.kind === 'youtube' ? media.end : undefined
  const original = media.kind === 'youtube'
    ? `https://www.youtube.com/watch?v=${media.videoId}&t=${media.start}s`
    : media.url

  return (
    <figure className="card-media">
      <p className="card-label">{labels.heading}</p>
      {media.kind === 'youtube' && (
        playing ? (
          <iframe
            className="media-video"
            src={`https://www.youtube-nocookie.com/embed/${media.videoId}?start=${media.start}${end ? `&end=${end}` : ''}&autoplay=1`}
            title={media.caption}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className="media-video media-play" onClick={() => setPlaying(true)}>
            <img src={`https://i.ytimg.com/vi/${media.videoId}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
            <span><span aria-hidden="true">▶ </span>{labels.play}</span>
          </button>
        )
      )}
      {media.kind === 'image' && (
        <img className="media-image" src={media.src} alt={media.caption} loading="lazy" decoding="async" />
      )}
      {media.kind === 'x' && media.post && (
        <a className="x-card" href={original} target="_blank" rel="noopener noreferrer">
          <span className="x-head">
            {media.post.avatar && <img src={media.post.avatar} alt="" width="40" height="40" loading="lazy" decoding="async" />}
            <span>
              <strong><bdi>{media.post.name}</bdi></strong>
              <span><bdi dir="ltr">@{media.post.handle}</bdi> · <time dateTime={media.post.date}>
                {new Intl.DateTimeFormat(languageTag(locale), { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(media.post.date))}
              </time></span>
            </span>
          </span>
          <span className="x-text" dir="auto">{media.post.text}</span>
          {media.post.image && (
            <span className="x-image">
              <img src={media.post.image} alt="" loading="lazy" decoding="async" />
              {media.post.video && <span className="x-play" aria-hidden="true">▶</span>}
            </span>
          )}
          <span className="x-open">{labels.post} ↗</span>
        </a>
      )}
      <figcaption className="media-credit">
        {media.kind === 'x' && media.post ? (
          <p><bdi>{media.caption}</bdi></p>
        ) : media.kind === 'x' ? (
          <a className="media-post" href={original} target="_blank" rel="noopener noreferrer">
            <strong><bdi>{media.creator}</bdi></strong>
            <bdi>{media.caption}</bdi>
            <span>{labels.post} ↗</span>
          </a>
        ) : (
          <>
            <p><bdi>{media.caption}</bdi></p>
            <p>
              {media.kind === 'youtube' && end !== undefined ? (
                <>
                  <a href={original} target="_blank" rel="noopener noreferrer">
                    {labels.watch} <bdi dir="ltr">{timestamp(media.start)}–{timestamp(end)}</bdi> ↗
                  </a>
                  {' · '}{labels.credit} <bdi>{media.creator}</bdi>
                </>
              ) : (
                <>
                  {media.kind !== 'link' && <>{labels.credit}{' '}</>}
                  <a href={original} target="_blank" rel="noopener noreferrer">
                    {media.kind === 'link' && <>{labels.example}{' · '}</>}
                    <bdi>{media.creator}</bdi>
                    {media.kind === 'link' && ' ↗'}
                  </a>
                </>
              )}
              {media.kind === 'image' && (
                <>{' · '}<a href={media.licenseUrl} target="_blank" rel="noopener noreferrer">{media.license}</a></>
              )}
            </p>
          </>
        )}
      </figcaption>
    </figure>
  )
}
