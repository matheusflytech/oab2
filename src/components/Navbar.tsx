import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const location = useLocation();

  const links = [
    { to: "/", label: "Início" },
    { to: "/materias", label: "Matérias" },
    { to: "/simulado", label: "Simulado" },
    { to: "/revisao", label: "Revisão" },
  ];

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/oab-logo.png"
            alt="OAB"
            className="h-7 w-auto select-none"
            draggable={false}
          />
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
