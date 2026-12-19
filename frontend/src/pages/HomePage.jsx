import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../components/Button.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { SoundscapeCard } from '../components/SoundscapeCard.jsx'
import { moods, recentlyPlayedIds } from '../data/soundscapes.js'

export function HomePage({
  soundscapes,
  selectedId,
  onExploreMood,
  onExplore,
  onSelect,
}) {
  const recentlyPlayed = recentlyPlayedIds
    .map((id) => soundscapes.find((soundscape) => soundscape.id === id))
    .filter(Boolean)

  return (
    <div className="page home-page">
      <section className="welcome" aria-labelledby="welcome-title">
        <div className="welcome__copy">
          <p className="eyebrow">A LITTLE SPACE, JUST FOR YOU</p>
          <h1 id="welcome-title">Let the universe <span>slow down.</span></h1>
          <p className="welcome__description">
            Find a softer rhythm in a collection of imagined soundscapes.
          </p>
          <Button icon={ArrowRight} onClick={onExplore} variant="primary">
            Explore soundscapes
          </Button>
        </div>
        <div className="welcome__art" aria-hidden="true">
          <div className="welcome__planet" />
          <span className="welcome__star welcome__star--one" />
          <span className="welcome__star welcome__star--two" />
          <span className="welcome__star welcome__star--three" />
          <span className="welcome__orbit welcome__orbit--one" />
          <span className="welcome__orbit welcome__orbit--two" />
        </div>
      </section>

      <section className="content-section" aria-labelledby="featured-title">
        <SectionHeading
          id="featured-title"
          eyebrow="A PLACE TO BEGIN"
          title="Featured soundscapes"
          description="Small sample sketches for the space between things."
          action={<Button icon={ArrowRight} onClick={onExplore}>View all</Button>}
        />
        <div className="soundscape-grid soundscape-grid--three">
          {soundscapes.slice(0, 3).map((soundscape) => (
            <SoundscapeCard
              key={soundscape.id}
              soundscape={soundscape}
              selected={soundscape.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      </section>

      <section className="content-section" aria-labelledby="mood-title">
        <SectionHeading
          id="mood-title"
          eyebrow="FOLLOW THE FEELING"
          title="Explore by mood"
          description="Start with what you need right now."
        />
        <div className="mood-grid">
          {moods.map((mood) => (
            <button
              className={`mood-card ${mood.artwork}`}
              key={mood.name}
              type="button"
              onClick={() => onExploreMood(mood.name)}
            >
              <span className="mood-card__visual" aria-hidden="true">
                <Sparkles size={16} />
              </span>
              <span className="mood-card__name">{mood.name}</span>
              <span className="mood-card__note">{mood.note}</span>
              <ArrowRight className="mood-card__arrow" size={16} aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section className="content-section" aria-labelledby="recent-title">
        <SectionHeading
          id="recent-title"
          eyebrow="SAMPLE HISTORY"
          title="Recently played"
          description="A few sample sketches for your return."
        />
        <div className="soundscape-grid soundscape-grid--three soundscape-grid--recent">
          {recentlyPlayed.map((soundscape) => (
            <SoundscapeCard
              key={soundscape.id}
              soundscape={soundscape}
              selected={soundscape.id === selectedId}
              onSelect={onSelect}
              compact
            />
          ))}
        </div>
      </section>

      <section className="discovery" aria-labelledby="discovery-title">
        <div className="discovery__art" aria-hidden="true">
          <span className="discovery__moon" />
          <span className="discovery__horizon" />
        </div>
        <div className="discovery__copy">
          <p className="eyebrow">A CURATED MOMENT · SAMPLE</p>
          <h2 id="discovery-title">For the quieter hours.</h2>
          <p>A little collection for when the day is done and the stars are out.</p>
          <Button icon={ArrowRight} onClick={() => onExploreMood('Unwind')}>
            Find your stillness
          </Button>
        </div>
      </section>
    </div>
  )
}
