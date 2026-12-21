import { useForm } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { addAppointment, getAppointment, getDoctors, updateAppointment } from "../services/api";
import { useFetch } from "../services/useFetch";
import { useAppStore } from "../stores/useAppStore";
import Status from "../components/Status";

export default function BookAppointmentPage() {
  const { id } = useParams(); // present only when editing
  const { data, loading, error } = useFetch(async () => {
    const doctors = (await getDoctors()).data;
    const appointment = id ? (await getAppointment(id)).data : null;
    return { data: { doctors, appointment } };
  });

  if (loading || error) return <Status loading={loading} error={error} />;
  return <BookingForm id={id} {...data} />;
}

function BookingForm({ id, doctors, appointment }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { patientName, showToast } = useAppStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: appointment || { patientName, doctorId: params.get("doctor") || "" },
  });
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

  const onSubmit = async (values) => {
    const doctorName = doctors.find((d) => d.id === values.doctorId).name;
    try {
      if (id) await updateAppointment(id, { ...values, doctorName });
      else await addAppointment({ ...values, doctorName });
      showToast(id ? "Appointment updated" : "Appointment booked");
      navigate("/appointments");
    } catch {
      showToast("Could not save. Try again.");
    }
  };

  const field = (name, label, rules, props = {}) => (
    <div className="mb-3">
      <label className="form-label" htmlFor={name}>{label}</label>
      <input id={name} className={`form-control ${errors[name] ? "is-invalid" : ""}`} {...props} {...register(name, rules)} />
      <div className="invalid-feedback">{errors[name]?.message}</div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="col-md-8 col-lg-6 mx-auto">
      <h1 className="h3">{id ? "Reschedule appointment" : "Book appointment"}</h1>
      {field("patientName", "Patient name", { required: "Enter the patient name", minLength: { value: 3, message: "At least 3 characters" } })}
      {field("contact", "Email or phone", {
        required: "Enter an email or phone",
        pattern: { value: /^([^\s@]+@[^\s@]+\.[^\s@]+|01[0125]\d{8})$/, message: "Enter a valid email or Egyptian mobile number" },
      })}
      <div className="mb-3">
        <label className="form-label" htmlFor="doctorId">Doctor</label>
        <select id="doctorId" className={`form-select ${errors.doctorId ? "is-invalid" : ""}`} {...register("doctorId", { required: "Choose a doctor" })}>
          <option value="">Choose a doctor</option>
          {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <div className="invalid-feedback">{errors.doctorId?.message}</div>
      </div>
      {field("date", "Date", { required: "Choose a date", validate: (v) => v >= today || "Date cannot be in the past" }, { type: "date", min: today })}
      {field("time", "Time", { required: "Choose a time" }, { type: "time" })}
      {field("note", "Note (optional)")}
      <button className="btn btn-primary" disabled={isSubmitting}>{id ? "Save changes" : "Book appointment"}</button>
    </form>
  );
}
