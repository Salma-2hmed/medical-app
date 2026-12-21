import { Outlet, useLocation } from "react-router";
import Navbar from "./components/Navbar";
import { useAppStore } from "./stores/useAppStore";

export default function App() {
  const { pathname } = useLocation();
  const toast = useAppStore((s) => s.toast);

  return (
    <>
      <Navbar />
      <main className="container py-4">
        {/* key resets page state when the URL changes */}
        <Outlet key={pathname} />
      </main>
      {toast && <div className="alert alert-success position-fixed bottom-0 end-0 m-3">{toast}</div>}
    </>
  );
}
