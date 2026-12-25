import { useState } from 'react'
import PlaceCard from '../components/PlaceCard.jsx'
import { places } from '../data/places.js'

const filters = ['All', 'Ancient', 'Beach', 'Islamic']

export default function Places() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? places : places.filter((p) => p.type === filter)

  return (
    <section className="section container">
      <h2>Tourism places</h2>
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid places">
        {visible.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </section>
  )
}
