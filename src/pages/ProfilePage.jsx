import { useRef } from "react";
import { useAppStore } from "../stores/useAppStore";

export default function ProfilePage() {
  const { patientName, setPatientName, favorites, showToast } = useAppStore();
  const nameRef = useRef(null); // uncontrolled input

  const save = (e) => {
    e.preventDefault();
    setPatientName(nameRef.current.value.trim());
    showToast("Profile saved");
  };

  return (
    <form onSubmit={save} className="col-md-6">
      <h1 className="h3">Profile</h1>
      <label className="form-label" htmlFor="name">Your name</label>
      <input id="name" ref={nameRef} defaultValue={patientName} className="form-control mb-3" />
      <button className="btn btn-primary">Save name</button>
      <p className="mt-3">Favorite doctors: {favorites.length}</p>
    </form>
  );
}
