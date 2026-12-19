import { Check, Plus } from 'lucide-react'

export function SoundscapeCard({ soundscape, selected, onSelect, compact = false }) {
  const { title, category, mood, description, artwork } = soundscape

  return (
    <article className={`soundscape-card${compact ? ' soundscape-card--compact' : ''}`}>
      <button
        className={`soundscape-card__select${selected ? ' is-selected' : ''}`}
        type="button"
        onClick={() => onSelect(soundscape)}
        aria-pressed={selected}
        aria-label={`${selected ? 'Selected' : 'Select'} sample soundscape: ${title}`}
      >
        <span className={`soundscape-card__art artwork--${artwork}`} aria-hidden="true">
          <span className="soundscape-card__sample">SAMPLE</span>
          <span className="soundscape-card__select-icon">
            {selected ? <Check size={17} /> : <Plus size={17} />}
          </span>
        </span>
        <span className="soundscape-card__body">
          <span className="soundscape-card__meta">{category} <span>·</span> {mood}</span>
          <span className="soundscape-card__title">{title}</span>
          {!compact && <span className="soundscape-card__description">{description}</span>}
        </span>
      </button>
    </article>
  )
}
