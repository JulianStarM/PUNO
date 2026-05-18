import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Eye, Crown, Star, BadgeCheck, MessageCircle, Flag } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { obtenerAnuncio, getImageUrl } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export const Route = createFileRoute("/anuncio/$id")({
  component: DetailPage,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <h1 className="text-2xl font-bold">Anuncio no encontrado</h1>
        <Link to="/" className="mt-3 inline-block text-accent">Volver al inicio</Link>
      </div>
    </div>
  ),
});

function DetailPage() {
  const { id } = Route.useParams();
  const { data: a, isLoading } = useQuery({
    queryKey: ["anuncio", id],
    queryFn: () => obtenerAnuncio(Number(id)),
  });
  const [activeImg, setActiveImg] = useState(0);

  if (!isLoading && !a) throw notFound();

  // Safe variables for compatibility with both Mock and DB
  const fotosArray: string[] = a ? (
    a.fotos && a.fotos.length > 0
      ? a.fotos.map((f: any) => getImageUrl(f.url))
      : (a.imagenes && a.imagenes.length > 0 ? a.imagenes.map((url: string) => getImageUrl(url)) : [getImageUrl(null)])
  ) : [];

  const catLabel = a ? (a.categoria?.nombre || a.categoria || "Anuncio") : "Anuncio";
  const userName = a ? (a.usuario?.nombre || a.user?.nombre || "Usuario") : "Usuario";
  const isVerified = a ? (a.usuario?.verificado || a.user?.verificado || false) : false;
  const locationLabel = a ? (a.distrito?.nombre || a.ubicacion || "Puno") : "Puno";
  const isPremium = a ? (a.destacado || a.premium || a.plan?.destacado) : false;
  const publicadoEn = a ? (a.publicado_en || (a.creado_en ? new Date(a.creado_en).toLocaleDateString() : 'Hoy')) : '';

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-5xl px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Volver
        </Link>

        {isLoading || !a ? (
          <div className="mt-4 h-96 animate-pulse rounded-xl bg-muted" />
        ) : (
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-[4/3] bg-muted">
                  <img src={fotosArray[activeImg]} alt={a.titulo} className="h-full w-full object-cover" />
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    {isPremium && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--gradient-premium)] px-2.5 py-1 text-xs font-bold text-premium-foreground shadow">
                        <Crown className="h-3.5 w-3.5" /> Premium
                      </span>
                    )}
                    {!isPremium && a.destacado && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                        <Star className="h-3.5 w-3.5" /> Destacado
                      </span>
                    )}
                  </div>
                </div>
                {fotosArray.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto p-2">
                    {fotosArray.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`h-16 w-20 shrink-0 overflow-hidden rounded-md border-2 transition ${
                          activeImg === i ? "border-accent" : "border-transparent opacity-70"
                        }`}
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-xl border border-border bg-card p-5">
                <h2 className="text-sm font-semibold text-muted-foreground">Descripción</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-foreground">{a.descripcion}</p>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex flex-wrap gap-1.5 items-center mb-2">
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground capitalize">
                    {catLabel}
                  </span>
                  {a.estado === "ocupado" && (
                    <span className="rounded-full bg-destructive text-destructive-foreground px-2.5 py-0.5 text-[11px] font-bold shadow-sm">
                      Ocupado / Alquilado
                    </span>
                  )}
                  {a.estado === "reservado" && (
                    <span className="rounded-full bg-amber-500 text-white px-2.5 py-0.5 text-[11px] font-bold shadow-sm">
                      Reservado
                    </span>
                  )}
                  {a.estado === "publicado" && (catLabel.toLowerCase().includes("cuarto") || catLabel.toLowerCase().includes("inmueble")) && (
                    <span className="rounded-full bg-success text-success-foreground px-2.5 py-0.5 text-[11px] font-bold shadow-sm">
                      Disponible
                    </span>
                  )}
                </div>
                <h1 className="text-2xl font-bold text-foreground">{a.titulo}</h1>
                {a.precio !== null && (
                  <div className="mt-2 text-3xl font-bold text-primary">
                    S/ {a.precio}
                    <span className="text-sm font-normal text-muted-foreground">
                      {catLabel.toLowerCase().includes("servicio") ? "" : " /mes"}
                    </span>
                  </div>
                )}
                <div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {locationLabel}
                </div>

                <a
                  href={`https://wa.me/${a.whatsapp}?text=${encodeURIComponent(`Hola, vi tu anuncio "${a.titulo}" en PunoClasificados`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-success px-4 py-3 font-semibold text-success-foreground shadow-sm transition hover:brightness-110"
                >
                  <MessageCircle className="h-5 w-5" /> Contactar por WhatsApp
                </a>
                <button className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm text-muted-foreground hover:bg-secondary">
                  <Flag className="h-4 w-4" /> Reportar anuncio
                </button>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Anunciante</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-secondary font-bold text-primary uppercase">
                    {userName[0]}
                  </div>
                  <div>
                    <p className="flex items-center gap-1 font-semibold text-foreground">
                      {userName}
                      {isVerified && <BadgeCheck className="h-4 w-4 text-accent" />}
                    </p>
                    <p className="text-xs text-muted-foreground">Miembro de PunoClasificados</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {a.vistas || 0} vistas</span>
                  <span>Publicado: {publicadoEn}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
