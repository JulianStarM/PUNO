import { Link } from "@tanstack/react-router";
import { MapPin, PlusCircle } from "lucide-react";

export function Header() {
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
          <Link to="/" search={{ cat: "cuartos" }} className="rounded-md px-3 py-2 text-foreground/70 hover:bg-secondary hover:text-foreground">Cuartos</Link>
          <Link to="/" search={{ cat: "trabajos" }} className="rounded-md px-3 py-2 text-foreground/70 hover:bg-secondary hover:text-foreground">Trabajos</Link>
          <Link to="/" search={{ cat: "servicios" }} className="hidden rounded-md px-3 py-2 text-foreground/70 hover:bg-secondary hover:text-foreground sm:inline">Servicios</Link>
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
