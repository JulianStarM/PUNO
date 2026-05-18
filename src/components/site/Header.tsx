import { Link } from "@tanstack/react-router";
import { MapPin, PlusCircle } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-primary">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">PC</span>
          <span className="hidden sm:inline">PunoClasificados</span>
        </Link>
        <div className="ml-2 hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
          <MapPin className="h-3.5 w-3.5" /> Puno, Perú
        </div>
        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link to="/" search={{ cat: "inmuebles" }} className="rounded-md px-3 py-2 text-foreground/70 hover:bg-secondary hover:text-foreground">Inmuebles</Link>
          <Link to="/" search={{ cat: "empleos" }} className="rounded-md px-3 py-2 text-foreground/70 hover:bg-secondary hover:text-foreground">Empleos</Link>
          
          {isAuthenticated ? (
            <div className="flex items-center gap-2 px-3 py-2 text-foreground/70">
              <span className="font-medium text-foreground">{user?.nombre}</span>
              {user?.rol === "admin" && (
                <Link to="/admin" className="text-xs font-semibold text-primary hover:underline">Admin</Link>
              )}
              <button onClick={() => logout()} className="text-xs hover:underline">Salir</button>
            </div>
          ) : (
            <Link to="/login" className="rounded-md px-3 py-2 font-medium text-foreground/70 hover:text-foreground">Ingresar</Link>
          )}

          <Link
            to="/publicar"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-accent-foreground shadow-sm transition hover:brightness-110"
          >
            <PlusCircle className="h-4 w-4" /> Publicar
          </Link>
        </nav>
      </div>
    </header>
  );
}
