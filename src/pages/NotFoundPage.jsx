import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="text-center py-5">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Link to="/" className="btn btn-primary">Back to doctors</Link>
    </div>
  );
}
