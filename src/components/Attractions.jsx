import { useState } from 'react';
import AttractionCard from './AttractionCard';

export default function Attractions({ attractions, categories }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [favoriteIds, setFavoriteIds] = useState([]);

  const filteredAttractions =
    activeFilter === 'all'
      ? attractions
      : attractions.filter((item) => item.category === activeFilter);

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="atrakcje" className="attractions">
      <h2>Atrakcje</h2>

      <div className="trip-summary">
        Twój plan wycieczki: {favoriteIds.length} z {attractions.length} wybranych miejsc
      </div>

      <div className="filters" role="group" aria-label="Filtruj atrakcje">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
            aria-pressed={activeFilter === cat.id}
            onClick={() => setActiveFilter(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filteredAttractions.map((attraction) => (
          <AttractionCard
            key={attraction.id}
            attraction={attraction}
            isFavorite={favoriteIds.includes(attraction.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}
