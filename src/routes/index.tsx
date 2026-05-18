import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, MapPin, Crown, ShieldCheck, Zap } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AdCard } from "@/components/site/AdCard";
import { listarAnuncios, type Categoria } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

type Search = { cat?: string; q?: string };

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    cat: (s.cat as string) ?? "todos",
    q: (s.q as string) ?? "",
  }),
  component: HomePage,
  head: () => ({
    meta: [
      { title: "PunoClasificados — Cuartos, Trabajos y Servicios en Puno" },
      { name: "description", content: "Marketplace local de Puno, Perú. Encuentra alquiler de cuartos, trabajos y servicios verificados. Publica tu anuncio con pago seguro por Yape o Plin." },
    ],
  }),
});

const CATS: { id: string; label: string; emoji: string }[] = [
  { id: "todos", label: "Todos", emoji: "🗂️" },
  { id: "inmuebles", label: "Inmuebles", emoji: "🏢" },
  { id: "vehiculos", label: "Vehículos", emoji: "🚗" },
  { id: "empleos", label: "Empleos", emoji: "💼" },
  { id: "servicios", label: "Servicios", emoji: "🛠️" },
];

function HomePage() {
  const { cat = "todos", q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(q);

  const { data: anuncios = [], isLoading } = useQuery({
    queryKey: ["anuncios", cat, q],
    queryFn: () => listarAnuncios({ categoria: cat, q }),
  });

  const premium = useMemo(() => anuncios.filter((a) => a.premium), [anuncios]);
  const resto = useMemo(() => anuncios.filter((a) => !a.premium), [anuncios]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative overflow-hidden bg-[var(--gradient-hero)] text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            <MapPin className="h-3.5 w-3.5" /> Hecho para la ciudad de Puno
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
            Cuartos, trabajos y servicios locales — en un solo lugar.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/80">
            La alternativa seria a los grupos de Facebook. Anuncios verificados, contacto directo por WhatsApp y publicación rápida con Yape o Plin.
          </p>

          <form
            onSubmit={(e) => { e.preventDefault(); navigate({ search: { cat, q: query } }); }}
            className="mt-6 flex items-center gap-2 rounded-xl bg-background p-2 shadow-[var(--shadow-elevated)]"
          >
            <Search className="ml-2 h-5 w-5 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca: 'cuarto cerca a UNA', 'mozo', 'gasfitero'..."
              className="flex-1 bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:brightness-110">
              Buscar
            </button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <Link
                key={c.id}
                to="/"
                search={{ cat: c.id, q }}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  cat === c.id ? "bg-background text-primary" : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {c.emoji} {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Premium row */}
      {premium.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-10">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <Crown className="h-5 w-5 text-premium" /> Anuncios Premium
            </h2>
            <span className="text-xs text-muted-foreground">Visibilidad máxima</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {premium.map((a) => <AdCard key={a.id} a={a} />)}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 pt-10">
        <h2 className="mb-3 text-lg font-bold text-foreground">
          {cat === "todos" ? "Todos los anuncios" : CATS.find((c) => c.id === cat)?.label}
        </h2>
        {isLoading ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : resto.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            No hay anuncios con esos filtros. <Link to="/publicar" className="font-semibold text-accent">Publica el primero</Link>.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {resto.map((a) => <AdCard key={a.id} a={a} />)}
          </div>
        )}
      </section>

      {/* Why us */}
      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-3">
          <Feature icon={<ShieldCheck className="h-5 w-5" />} title="Anuncios validados" text="El admin revisa cada publicación y comprobante de pago antes de activarla." />
          <Feature icon={<Zap className="h-5 w-5" />} title="Pago en segundos" text="Yape, Plin o tarjeta. Tu anuncio se activa apenas el pago se valida." />
          <Feature icon={<Crown className="h-5 w-5" />} title="Planes que sí venden" text="El plan Premium aparece en la portada y primero en las búsquedas." />
        </div>
        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:flex-row sm:text-left">
          <div className="flex-1">
            <h3 className="text-xl font-bold">¿Tienes algo que ofrecer?</h3>
            <p className="text-sm text-white/75">Publica desde S/ 5 y llega a miles de puneños esta semana.</p>
          </div>
          <Link to="/publicar" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:brightness-110">
            Publicar mi anuncio
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">{icon}</div>
      <div>
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
