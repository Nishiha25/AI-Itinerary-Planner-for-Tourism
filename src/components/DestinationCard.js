import { useNavigate } from "react-router-dom";
import "../styles/cards.css";

export default function DestinationCard({ name, desc, img }) {

  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() => navigate(`/destination/${name}`)}
      style={{ cursor: "pointer" }}
    >
      <img src={img} alt={name} />

      <div className="card-content">
        <h3>{name}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}