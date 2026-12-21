import { useState } from "react";
import { getDoctors } from "../services/api";
import { useFetch } from "../services/useFetch";
import DoctorCard from "../components/DoctorCard";
import Status from "../components/Status";

export default function DoctorsPage() {
  const { data, loading, error } = useFetch(getDoctors);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");

  if (loading || error) return <Status loading={loading} error={error} />;

  const specialties = [...new Set(data.map((d) => d.specialty))];
  const doctors = data.filter(
    (d) => d.name.toLowerCase().includes(search.toLowerCase()) && (!specialty || d.specialty === specialty)
  );

  return (
    <>
      <h1 className="h3 mb-3">Find your doctor</h1>
      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <input className="form-control" placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="col-md-4">
          <select className="form-select" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
            <option value="">All specialties</option>
            {specialties.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      {doctors.length === 0 && <p>No doctors match your search.</p>}
      <div className="row g-3">
        {doctors.map((d) => (
          <div key={d.id} className="col-sm-6 col-lg-4"><DoctorCard doctor={d} /></div>
        ))}
      </div>
    </>
  );
}
