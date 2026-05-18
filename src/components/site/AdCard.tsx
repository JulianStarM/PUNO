import { Link } from "@tanstack/react-router";
import { MapPin, Eye, Crown, Star, BadgeCheck } from "lucide-react";
import { type Anuncio, getImageUrl } from "@/lib/api";

const CAT_LABEL: Record<Anuncio["categoria"], string> = {
  cuartos: "Cuarto",
  trabajos: "Trabajo",
  servicios: "Servicio",
};

export function AdCard({ a }: { a: any }) {
  const isPremium = a.destacado || a.premium || a.plan?.destacado;
  
  // Safe image resolution for mock (a.imagenes) and live puno2 (a.fotos)
  const rawImg = a.fotos && a.fotos.length > 0
    ? a.fotos[0].url
    : (a.imagenes && a.imagenes.length > 0 ? a.imagenes[0] : null);
  const imageUrl = getImageUrl(rawImg);

  // Dynamic category name
  const catLabel = a.categoria?.nombre || a.categoria || "Anuncio";

  // Dynamic user name
  const userName = a.usuario?.nombre || a.user?.nombre || "Usuario";
  const isVerified = a.usuario?.verificado || a.user?.verificado || false;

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
          src={imageUrl}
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
          <span className="rounded-full bg-background/90 px-2 py-0.5 text-[11px] font-medium text-foreground/70">
            {catLabel}
          </span>
          {a.estado === "ocupado" && (
            <span className="rounded-full bg-destructive text-destructive-foreground px-2 py-0.5 text-[11px] font-bold shadow">
              Ocupado / Alquilado
            </span>
          )}
          {a.estado === "reservado" && (
            <span className="rounded-full bg-amber-500 text-white px-2 py-0.5 text-[11px] font-bold shadow">
              Reservado
            </span>
          )}
          {a.estado === "publicado" && (catLabel.toLowerCase().includes("cuarto") || catLabel.toLowerCase().includes("inmueble")) && (
            <span className="rounded-full bg-success text-success-foreground px-2 py-0.5 text-[11px] font-bold shadow">
              Disponible
            </span>
          )}
        </div>
        {a.precio !== null && (
          <div className="absolute bottom-2 right-2 rounded-md bg-primary px-2 py-1 text-sm font-bold text-primary-foreground">
            S/ {a.precio}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-foreground">{a.titulo}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" /> {a.distrito || a.ubicacion || "Puno"}
        </div>
        <div className="mt-auto flex items-center justify-between pt-1 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            {isVerified && <BadgeCheck className="h-3 w-3 text-accent" />}
            {userName}
          </span>
          <span className="inline-flex items-center gap-1"><Eye className="h-3 w-3" /> {a.visitas ?? 0}</span>
        </div>
      </div>
    </Link>
  );
}
