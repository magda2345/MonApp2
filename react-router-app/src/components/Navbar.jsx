import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <span className="brand">MonSite</span>
      <nav>
        <ul>
          {links.map(({ to, label }) => (
            <li key={to}>
              {/* NavLink ajoute automatiquement la classe "active" sur la page courante */}
              <NavLink to={to} end className={({ isActive }) => (isActive ? "active" : "")}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
