import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { listarAnuncios } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { Check, X, DollarSign, TrendingUp, Users, FileText, Eye } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({ meta: [{ title: "Panel admin — PunoClasificados" }] }),
});

type Tab = "pendientes" | "pagos" | "metricas";

function AdminPage() {
  const [tab, setTab] = useState<Tab>("pendientes");
  const { data: anuncios = [] } = useQuery({ queryKey: ["admin-ads"], queryFn: () => listarAnuncios() });

  // Pretend the last 2 are pending for demo
  const [estados, setEstados] = useState<Record<number, "pendiente" | "aprobado" | "rechazado">>(
    Object.fromEntries(anuncios.slice(-2).map((a) => [a.id, "pendiente"])),
  );

  const pendientes = anuncios.filter((a) => estados[a.id] === "pendiente");

  const totalIngresos = anuncios.reduce(
    (s, a) => s + (a.plan === "premium" ? 35 : a.plan === "destacado" ? 15 : 5), 0,
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Panel administrador</h1>
            <p className="text-muted-foreground">Modera anuncios, valida pagos y controla ingresos.</p>
          </div>
          <Link to="/" className="text-sm text-accent">Ver sitio →</Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          <KPI icon={<DollarSign className="h-4 w-4" />} label="Ingresos del mes" value={`S/ ${totalIngresos}`} />
          <KPI icon={<FileText className="h-4 w-4" />} label="Anuncios activos" value={anuncios.length.toString()} />
          <KPI icon={<TrendingUp className="h-4 w-4" />} label="Pendientes" value={pendientes.length.toString()} accent />
          <KPI icon={<Users className="h-4 w-4" />} label="Usuarios" value="42" />
        </div>

        <div className="mt-6 flex gap-1 border-b border-border">
          {([
            ["pendientes", "Anuncios pendientes"],
            ["pagos", "Validación de pagos"],
            ["metricas", "Métricas"],
          ] as [Tab, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${
                tab === id ? "border-accent text-accent" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >{label}</button>
          ))}
        </div>

        {tab === "pendientes" && (
          <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
            {pendientes.length === 0 ? (
              <p className="p-8 text-center text-sm text-muted-foreground">No hay anuncios pendientes 🎉</p>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-secondary text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 text-left">Anuncio</th>
                    <th className="px-4 py-2 text-left">Plan</th>
                    <th className="px-4 py-2 text-left">Usuario</th>
                    <th className="px-4 py-2 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {pendientes.map((a) => (
                    <tr key={a.id} className="border-t border-border">
                      <td className="flex items-center gap-3 px-4 py-3">
                        <img src={a.imagenes[0]} alt="" className="h-10 w-14 rounded object-cover" />
                        <div>
                          <p className="font-medium">{a.titulo}</p>
                          <p className="text-xs text-muted-foreground capitalize">{a.categoria}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 capitalize">{a.plan}</td>
                      <td className="px-4 py-3">{a.usuario.nombre}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setEstados({ ...estados, [a.id]: "aprobado" })}
                          className="mr-1 inline-flex items-center gap-1 rounded-md bg-success px-3 py-1.5 text-xs font-semibold text-success-foreground"
                        ><Check className="h-3.5 w-3.5" /> Aprobar</button>
                        <button
                          onClick={() => setEstados({ ...estados, [a.id]: "rechazado" })}
                          className="inline-flex items-center gap-1 rounded-md bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground"
                        ><X className="h-3.5 w-3.5" /> Rechazar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "pagos" && (
          <div className="mt-4 rounded-xl border border-border bg-card p-6 text-sm">
            <p className="text-muted-foreground">
              Aquí aparecen los comprobantes Yape/Plin enviados por los usuarios. El admin valida y activa el anuncio.
            </p>
            <ul className="mt-4 space-y-2">
              {pendientes.map((a) => (
                <li key={a.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <span>{a.titulo} — <strong>S/ {a.plan === "premium" ? 35 : a.plan === "destacado" ? 15 : 5}</strong></span>
                  <a className="text-accent" href="#">Ver comprobante</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "metricas" && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {anuncios.slice(0, 4).map((a) => (
              <div key={a.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <img src={a.imagenes[0]} alt="" className="h-14 w-20 rounded object-cover" />
                <div className="flex-1">
                  <p className="line-clamp-1 text-sm font-medium">{a.titulo}</p>
                  <p className="text-xs text-muted-foreground capitalize">{a.plan} · {a.categoria}</p>
                </div>
                <div className="text-right">
                  <p className="inline-flex items-center gap-1 text-sm font-semibold"><Eye className="h-3.5 w-3.5" /> {a.vistas}</p>
                  <p className="text-xs text-muted-foreground">vistas</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function KPI({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl border bg-card p-4 ${accent ? "border-accent" : "border-border"}`}>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">{icon} {label}</div>
      <p className="mt-1 font-display text-2xl font-bold text-foreground">{value}</p>
    </div>
  );
}
