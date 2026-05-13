import { useParams } from "react-router-dom";
import { destinationDetails } from "../data/destinationDetails";
import { locationCoordinates } from "../data/locationCoordinates";
import "../styles/destination.css";

export default function DestinationDetails() {

  const { name } = useParams();
  const destination = destinationDetails[name];

  if (!destination) {
    return <h2 className="not-found">Destination not found</h2>;
  }

  return (
    <div className="destination-container">

      {/* HEADER */}
      <div className="destination-header">
        <h1>{destination.title}</h1>
        <p>{destination.description}</p>
      </div>

      <h2 className="section-title">Top Tourist Places</h2>

      <div className="places-grid">
        {destination.places.map((place, index) => {

          const coords = locationCoordinates[place.name];

          return (
            <div className="place-card" key={index}>

              {/* IMAGE */}
              <div className="card-image">
                <img src={place.img} alt={place.name} />

                {/* RATING OVER IMAGE */}
                <div className="overlay">
                  <span className="rating">⭐ {place.rating}</span>
                </div>
              </div>

              {/* CONTENT */}
              <div className="card-content">

                <div className="card-top">
                  <h3>{place.name}</h3>
                  <span className="category">{place.category}</span>
                </div>

                <p>{place.description}</p>

                <div className="time">⏱ {place.time}</div>

                {coords && (
                  <div className="coords">
                    📍 {coords.lat}, {coords.lng}
                  </div>
                )}

                <button
                  className="view-btn"
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps?q=${coords.lat},${coords.lng}`
                    )
                  }
                >
                  View on Map
                </button>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}