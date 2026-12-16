import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { translateSegments } from '../src/data/translate.mjs'

const pack = locale => JSON.parse(readFileSync(new URL(`../dist/data/${locale}.json`, import.meta.url)))
const en = pack('en')
const fr = pack('fr')

// One expected catalog ID per issue, in speaking order.
const cases = [
  [fr, "la physique de mon jeu n'est pas naturelle", 'rigid-body-physics'],
  [fr, 'le son est faible sur ma vidéo', 'lufs-integrated-loudness'],
  [fr, 'mon jeu est décalé', 'responsive-controls'],
  [fr, "je travaille sur un jeu vidéo, mon personnage, quand il saute, c'est pas naturel. Et aussi l'audio il est un peu décalé", 'variable-jump', 'waveform-audio-sync'],
  [en, 'My guy keeps sliding once I let go of the stick', 'frame-independent-damping'],
  [fr, 'Je saute juste après le bord ça marche jamais', 'coyote-time'],
  [en, 'I press jump a little before landing but nothing happens', 'input-buffering'],
  [fr, 'On dirait que mon perso saute sur la lune', 'variable-jump'],
  [en, 'Can I steer my character mid jump?', 'air-control'],
  [fr, 'Les ennemis restent plantés sur place quand je tape', 'knockback'],
  [en, 'There is a weird pause between pressing a key and moving', 'responsive-controls'],
  [fr, 'Je voudrais que la caméra tremble à chaque explosion', 'screen-shake'],
  [en, 'Every dead guy falls in the exact same pose', 'ragdoll-physics'],
  [fr, 'Je veux rebondir de mur en mur', 'wall-jump-wall-slide'],
  [en, 'Let me jump a second time in the air', 'double-jump'],
  [fr, 'Les pieds glissent pendant la marche', 'root-motion'],
  [en, 'Fast objects go straight through thin walls', 'swept-aabb-collision'],
  [fr, 'Mon jeu rame dès que plein de trucs apparaissent', 'frame-budget'],
  [en, 'The music completely covers my narration', 'audio-ducking-curve'],
  [fr, 'Le micro sature dès que je crie', 'clipping-headroom'],
  [en, 'I keep adjusting the volume between whispers and screams', 'dynamic-compression'],
  [fr, 'On entend mon ventilo entre les phrases', 'noise-gate'],
  [en, 'My podcast is way quieter than other shows', 'lufs-integrated-loudness'],
  [fr, 'Ma voix résonne comme dans une salle de bain', 'de-reverb'],
  [en, 'The mouth moves before the words come out', 'waveform-audio-sync'],
  [fr, 'Quand je frappe ça manque vraiment de poids', 'hitstop'],
  [en, 'I am working on a platform game. Whenever I run off a ledge my jump gets ignored. Also the camera shakes like crazy when it follows me; the hits feel weak.', 'coyote-time', 'camera-damping', 'hitstop'],
  [fr, "Je monte une vidéo. Le son paraît bien trop faible par rapport aux autres vidéos. Mais la musique couvre ma voix quand je parle.\nEn plus les lèvres sont en avance sur le son.", 'lufs-integrated-loudness', 'audio-ducking-curve', 'waveform-audio-sync'],
  [en, 'My jump feels floaty and hits feel weak', 'variable-jump', 'hitstop'],
  [fr, 'Mon jeu tourne deux fois plus vite à 120 fps', 'delta-time'],
]

for (const [catalog, input, ...ids] of cases) {
  test(input, () => {
    const groups = translateSegments(catalog, input)
    assert.equal(groups.length, ids.length)
    ids.forEach((id, i) => {
      const found = groups[i].matches.map(term => term.id)
      assert.ok(found.length <= 3 && found.includes(id), `${id} missing from ${found}`)
    })
  })
}

test('unmatched fragments retain context without inventing a term', () => {
  assert.deepEqual(translateSegments(fr, 'Je travaille sur un jeu vidéo, qzxv blorf'), [
    { fragment: 'qzxv blorf', domain: 'gamedev', matches: [] },
  ])
})

test('specific audio complaints take priority over broad game context', () => {
  const [group] = translateSegments(en, 'The game audio is delayed')
  assert.equal(group.matches[0].id, 'waveform-audio-sync')
})

test('pilot descriptions ship in both languages and fall back to English', () => {
  const pilot = catalog => catalog.terms.filter(term => term.describedAs)
  assert.equal(pilot(en).length, 40)
  for (const catalog of [en, fr]) {
    const terms = pilot(catalog)
    assert.equal(terms.length, 40)
    for (const { id, describedAs } of terms) {
      assert.ok(Array.isArray(describedAs) && describedAs.length >= 8 && describedAs.length <= 12, id)
      assert.equal(new Set(describedAs).size, describedAs.length, id)
    }
  }
  const descriptions = catalog => Object.fromEntries(pilot(catalog).map(term => [term.id, term.describedAs]))
  assert.deepEqual(descriptions(pack('es')), descriptions(en))
})

test('a transcript keeps the final issue beyond the compact result limit', () => {
  const groups = translateSegments(en, 'My jump feels floaty and hits feel weak. '.repeat(80) + 'My podcast is quiet.')
  assert.equal(groups.length, 161)
  assert.ok(groups.at(-1).matches.some(term => term.id === 'lufs-integrated-loudness'))
})
