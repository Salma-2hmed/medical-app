import { Link, useParams } from "react-router";
import { getDoctor } from "../services/api";
import { useFetch } from "../services/useFetch";
import Status from "../components/Status";

export default function DoctorDetailsPage() {
  const { id } = useParams();
  const { data: doctor, loading, error } = useFetch(() => getDoctor(id));

  if (loading || error) return <Status loading={loading} error={error} />;

  return (
    <div className="row g-4">
      <div className="col-md-4"><img src={doctor.image} alt={doctor.name} className="img-fluid rounded" /></div>
      <div className="col-md-8">
        <h1>{doctor.name}</h1>
        <p className="text-primary">{doctor.specialty}</p>
        <p>{doctor.description}</p>
        <p>Available: {doctor.days.join(", ")}</p>
        <Link to={`/book?doctor=${doctor.id}`} className="btn btn-primary">Book appointment</Link>
      </div>
    </div>
  );
}
