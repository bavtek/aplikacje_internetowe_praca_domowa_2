import { useState } from 'react';
import AttractionCard from './AttractionCard';

export default function Attractions({ attractions, categories }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [favoriteIds, setFavoriteIds] = useState([]);

  const filteredAttractions =
    activeFilter === 'all'
      ? attractions
      : attractions.filter((item) => item.category === activeFilter);

  const selectedAttractions = attractions.filter((item) =>
    favoriteIds.includes(item.id)
  );

  const getCategoryLabel = (categoryId) => {
    const found = categories.find((cat) => cat.id === categoryId);
    return found ? found.label : categoryId;
  };

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="atrakcje" className="attractions">
      <h2>Atrakcje</h2>

      <div className="trip-summary">
        <div className="trip-summary-header">
          <h3>Zaplanuj swoją wycieczkę</h3>
          {selectedAttractions.length > 0 && (
            <button
              type="button"
              className="trip-clear-btn"
              onClick={() => setFavoriteIds([])}
            >
              Wyczyść plan
            </button>
          )}
        </div>

        {selectedAttractions.length === 0 ? (
          <p className="trip-empty">
            Nie wybrano jeszcze żadnych miejsc. Kliknij „Dodaj do planu” na wybranej karcie.
          </p>
        ) : (
          <table className="trip-table">
            <thead>
              <tr>
                <th>Lp.</th>
                <th>Atrakcja</th>
                <th>Kategoria</th>
                <th aria-label="Usuń"></th>
              </tr>
            </thead>
            <tbody>
              {selectedAttractions.map((item, index) => (
                <tr key={item.id}>
                  <td className="trip-col-num">{index + 1}.</td>
                  <td className="trip-col-title">{item.title}</td>
                  <td className="trip-col-cat">{getCategoryLabel(item.category)}</td>
                  <td className="trip-col-action">
                    <button
                      type="button"
                      className="trip-remove-btn"
                      aria-label={`Usuń ${item.title} z planu`}
                      onClick={() => toggleFavorite(item.id)}
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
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
