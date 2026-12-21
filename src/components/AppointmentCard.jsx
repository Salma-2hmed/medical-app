import { Link } from "react-router";

export default function AppointmentCard({ item, onDelete }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h2 className="h5">{item.doctorName}</h2>
        <p className="mb-1">{item.patientName} ({item.contact})</p>
        <p className="mb-2">{item.date} at {item.time}</p>
        {item.note && <p className="text-muted">{item.note}</p>}
        <Link to={`/appointments/${item.id}/edit`} className="btn btn-outline-primary me-2">Reschedule</Link>
        <button className="btn btn-outline-danger" onClick={() => onDelete(item.id)}>Cancel appointment</button>
      </div>
    </div>
  );
}
