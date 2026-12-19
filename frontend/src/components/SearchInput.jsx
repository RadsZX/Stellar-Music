import { Search, X } from 'lucide-react'

export function SearchInput({ value, onChange }) {
  return (
    <label className="search-input">
      <Search size={18} aria-hidden="true" />
      <span className="visually-hidden">Search sample soundscapes</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search soundscapes, moods, or moments"
      />
      {value && (
        <button
          className="search-input__clear"
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </label>
  )
}
