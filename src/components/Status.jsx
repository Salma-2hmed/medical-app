export default function Status({ loading, error }) {
  if (loading) return <div className="spinner-border text-primary" role="status" />;
  return <div className="alert alert-danger">{error}</div>;
}
