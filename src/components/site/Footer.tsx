import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-primary">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">PC</span>
            PunoClasificados
          </div>
          <p className="mt-2 text-muted-foreground">El marketplace local de Puno: cuartos, trabajos y servicios verificados.</p>
        </div>
        <div>
          <p className="font-semibold text-foreground">Categorías</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li><Link to="/" search={{ cat: "cuartos" }}>Alquiler de cuartos</Link></li>
            <li><Link to="/" search={{ cat: "trabajos" }}>Trabajos y empleos</Link></li>
            <li><Link to="/" search={{ cat: "servicios" }}>Avisos y servicios</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-foreground">Plataforma</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li><Link to="/publicar">Publicar anuncio</Link></li>
            <li><Link to="/admin">Panel administrador</Link></li>
            <li><Link to="/login">Iniciar sesión</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} PunoClasificados · Hecho en Puno, Perú
      </div>
    </footer>
  );
}
