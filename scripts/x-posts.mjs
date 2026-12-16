// Snapshots the public X posts used as media examples, so a card can show the post without any X script.
// The committed file is the fallback: a failed fetch keeps what is there and never fails the build.
import { readFile, writeFile } from 'node:fs/promises'

const snapshotFile = new URL('../src/data/x-posts.json', import.meta.url)
export const statusId = url => url.match(/\/status\/(\d+)/)?.[1]
// Only X's own image host: the snapshot ends up in <img src>.
const image = url => typeof url === 'string' && url.startsWith('https://pbs.twimg.com/') ? url : undefined

async function fetchPost(id) {
  const response = await fetch(`https://api.fxtwitter.com/status/${id}`, {
    headers: { 'user-agent': 'vibe-dictionary-build' },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const { tweet } = await response.json()
  if (!tweet?.author?.screen_name || typeof tweet.text !== 'string') throw new Error('unexpected response')
  const video = tweet.media?.videos?.[0]
  return {
    name: tweet.author.name,
    handle: tweet.author.screen_name,
    avatar: image(tweet.author.avatar_url),
    text: tweet.text,
    date: new Date(tweet.created_timestamp * 1000).toISOString(),
    image: image(tweet.media?.photos?.[0]?.url) ?? image(video?.thumbnail_url),
    video: !tweet.media?.photos?.length && Boolean(video),
  }
}

/** @returns {Promise<Record<string, object>>} snapshots by status id */
export async function xPosts(terms) {
  let saved = {}
  try {
    saved = JSON.parse(await readFile(snapshotFile, 'utf8'))
  } catch (error) {
    console.warn(`X posts: no usable snapshot (${error.message})`)
  }
  const ids = [...new Set(terms.filter(term => term.media?.kind === 'x').map(term => statusId(term.media.url)).filter(Boolean))].sort()
  const posts = Object.fromEntries((await Promise.all(ids.map(async id => {
    try {
      return [id, await fetchPost(id)]
    } catch (error) {
      console.warn(`X post ${id}: ${error.message}; keeping the committed snapshot`)
      return [id, saved[id]]
    }
  }))).filter(([, post]) => post))
  const next = `${JSON.stringify(posts, null, 2)}\n`
  if (next !== `${JSON.stringify(saved, null, 2)}\n`) await writeFile(snapshotFile, next, 'utf8')
  return posts
}
