import { Link } from "react-router";
import { useAppStore } from "../stores/useAppStore";

export default function DoctorCard({ doctor }) {
  const { favorites, toggleFavorite } = useAppStore();
  const isFavorite = favorites.includes(doctor.id);

  return (
    <div className="card h-100">
      <img src={doctor.image} alt={doctor.name} className="card-img-top object-fit-cover" height="220" />
      <div className="card-body">
        <h2 className="h5">{doctor.name}</h2>
        <p className="text-primary mb-1">{doctor.specialty}</p>
        <p className="mb-1">{doctor.description}</p>
        <p className="small text-muted">{doctor.days.join(", ")}</p>
        <Link to={`/doctors/${doctor.id}`} className="btn btn-primary me-2">View details</Link>
        <button className="btn btn-outline-danger" onClick={() => toggleFavorite(doctor.id)}>
          {isFavorite ? "♥ Favorite" : "♡ Add"}
        </button>
      </div>
    </div>
  );
}
