import { useMemo, useState } from 'react'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { SearchInput } from '../components/SearchInput.jsx'
import { SoundscapeCard } from '../components/SoundscapeCard.jsx'
import { soundscapes } from '../data/soundscapes.js'

const categories = ['All', ...new Set(soundscapes.map(({ category }) => category))]

export function ExplorePage({ initialMood, selectedId, onSelect }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [mood, setMood] = useState(initialMood)

  const filteredSoundscapes = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return soundscapes.filter((soundscape) => {
      const matchesCategory = category === 'All' || soundscape.category === category
      const matchesMood = !mood || soundscape.mood === mood
      const searchableText = [
        soundscape.title,
        soundscape.category,
        soundscape.mood,
        soundscape.description,
      ].join(' ').toLowerCase()

      return matchesCategory && matchesMood && searchableText.includes(searchTerm)
    })
  }, [category, mood, query])

  const selectCategory = (nextCategory) => {
    setCategory(nextCategory)
    setMood('')
  }

  return (
    <div className="page explore-page">
      <section className="explore-intro" aria-labelledby="explore-title">
        <p className="eyebrow">A SMALL UNIVERSE OF SOUND</p>
        <h1 id="explore-title">Explore</h1>
        <p>Browse imagined soundscapes by feeling, or follow a thought somewhere new.</p>
      </section>

      <SearchInput value={query} onChange={setQuery} />

      <section className="content-section explore-results" aria-labelledby="browse-title">
        <SectionHeading
          id="browse-title"
          eyebrow="SAMPLE COLLECTION"
          title={mood ? `${mood}, in your own time` : 'Browse soundscapes'}
          description="Every card is sample content. Select one to add it to your player."
        />

        <div className="category-list" aria-label="Filter soundscapes by category">
          {categories.map((item) => (
            <button
              className={`category-chip${category === item ? ' is-active' : ''}`}
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => selectCategory(item)}
            >
              {item}
            </button>
          ))}
          {mood && (
            <button className="category-chip category-chip--mood" type="button" onClick={() => setMood('')}>
              Mood: {mood} <span aria-hidden="true">×</span>
            </button>
          )}
        </div>

        {filteredSoundscapes.length > 0 ? (
          <div className="soundscape-grid soundscape-grid--explore">
            {filteredSoundscapes.map((soundscape) => (
              <SoundscapeCard
                key={soundscape.id}
                soundscape={soundscape}
                selected={soundscape.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
            <span className="eyebrow">NOTHING IN THIS ORBIT</span>
            <p>No sample soundscapes match that search. Try another word or clear your filters.</p>
            <button
              className="text-button"
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('All')
                setMood('')
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
