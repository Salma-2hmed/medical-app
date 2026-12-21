import { NavLink } from "react-router";

const links = [["/", "Doctors"], ["/book", "Book"], ["/appointments", "My appointments"], ["/profile", "Profile"]];

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary">
      <div className="container justify-content-start gap-3 flex-wrap">
        <span className="navbar-brand">MediBook</span>
        <div className="navbar-nav flex-row flex-wrap gap-3">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className="nav-link">{label}</NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
