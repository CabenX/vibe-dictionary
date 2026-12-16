import { useState } from 'react'
import type { Strings } from '../i18n'
import type { FlatTermMedia } from '../types/dictionary'

export function MediaExample({ media, labels }: { media: FlatTermMedia; labels: Strings['media'] }) {
  const [playing, setPlaying] = useState(false)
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
            src={`https://www.youtube-nocookie.com/embed/${media.videoId}?start=${media.start}&autoplay=1`}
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
      <figcaption className="media-credit">
        {media.kind === 'x' ? (
          <a className="media-post" href={original} target="_blank" rel="noopener noreferrer">
            <strong><bdi>{media.creator}</bdi></strong>
            <bdi>{media.caption}</bdi>
            <span>{labels.post} ↗</span>
          </a>
        ) : (
          <>
            <p><bdi>{media.caption}</bdi></p>
            <p>
              {media.kind !== 'link' && <>{labels.credit}{' '}</>}
              <a href={original} target="_blank" rel="noopener noreferrer">
                {media.kind === 'link' && <>{labels.example}{' · '}</>}
                <bdi>{media.creator}</bdi>
                {media.kind === 'link' && ' ↗'}
              </a>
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
