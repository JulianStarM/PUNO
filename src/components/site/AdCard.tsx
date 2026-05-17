import { Link } from "@tanstack/react-router";
import { MapPin, Eye, Crown, Star, BadgeCheck } from "lucide-react";
import type { Anuncio } from "@/lib/api";

const CAT_LABEL: Record<Anuncio["categoria"], string> = {
  cuartos: "Cuarto",
  trabajos: "Trabajo",
  servicios: "Servicio",
};

export function AdCard({ a }: { a: Anuncio }) {
  const isPremium = a.premium;
  return (
    <Link
      to="/anuncio/$id"
      params={{ id: String(a.id) }}
      className={`group relative flex flex-col overflow-hidden rounded-xl border bg-card transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)] ${
        isPremium ? "border-premium ring-1 ring-premium/40 shadow-[var(--shadow-premium)]" : "border-border shadow-[var(--shadow-card)]"
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={a.imagenes[0]}
          alt={a.titulo}
          loading="lazy"
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex flex-wrap gap-1">
          {isPremium && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--gradient-premium)] px-2 py-0.5 text-[11px] font-bold text-premium-foreground shadow">
              <Crown className="h-3 w-3" /> Premium
            </span>
          )}
          {!isPremium && a.destacado && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-foreground">
              <Star className="h-3 w-3" /> Destacado
            </span>
          )}
          <span className="rounded-full bg-background/90 px-2 py-0.5 text-[11px] font-medium text-foreground/70">
            {CAT_LABEL[a.categoria]}
          </span>
        </div>
        {a.precio !== null && (
          <div className="absolute bottom-2 right-2 rounded-md bg-primary px-2 py-1 text-sm font-bold text-primary-foreground">
            S/ {a.precio}
            {a.categoria === "trabajos" && <span className="ml-0.5 text-[10px] font-normal opacity-80">/mes</span>}
            {a.categoria === "cuartos" && <span className="ml-0.5 text-[10px] font-normal opacity-80">/mes</span>}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-foreground">{a.titulo}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" /> {a.ubicacion}
        </div>
        <div className="mt-auto flex items-center justify-between pt-1 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            {a.usuario.verificado && <BadgeCheck className="h-3 w-3 text-accent" />}
            {a.usuario.nombre}
          </span>
          <span className="inline-flex items-center gap-1"><Eye className="h-3 w-3" /> {a.vistas}</span>
        </div>
      </div>
    </Link>
  );
}
