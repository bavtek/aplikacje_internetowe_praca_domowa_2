export default function AttractionCard({ attraction, isFavorite, onToggleFavorite }) {
  return (
    <article className="card">
      <img src={attraction.image} alt={attraction.alt} />
      <div className="card-body">
        <h3>{attraction.title}</h3>
        <p>{attraction.description}</p>
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'saved' : ''}`}
          onClick={() => onToggleFavorite(attraction.id)}
        >
          {isFavorite ? '★ W planie wycieczki' : '☆ Dodaj do planu'}
        </button>
      </div>
    </article>
  );
}
