import { Link } from "react-router";
import { deleteAppointment, getAppointments } from "../services/api";
import { useFetch } from "../services/useFetch";
import { useAppStore } from "../stores/useAppStore";
import AppointmentCard from "../components/AppointmentCard";
import Status from "../components/Status";

export default function AppointmentsPage() {
  const { data, setData, loading, error } = useFetch(getAppointments);
  const showToast = useAppStore((s) => s.showToast);

  if (loading || error) return <Status loading={loading} error={error} />;

  const handleDelete = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    try {
      await deleteAppointment(id);
      setData((list) => list.filter((a) => a.id !== id));
      showToast("Appointment cancelled");
    } catch {
      showToast("Could not cancel. Try again.");
    }
  };

  return (
    <>
      <h1 className="h3 mb-3">My appointments</h1>
      {data.length === 0 && <p>No appointments yet. <Link to="/book">Book one</Link></p>}
      {data.map((item) => <AppointmentCard key={item.id} item={item} onDelete={handleDelete} />)}
    </>
  );
}
