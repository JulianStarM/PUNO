import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getAdminDashboard, getAdminAnuncios, getAdminPagos, aprobarAnuncio, rechazarAnuncio, validarPago, rechazarPago, getImageUrl } from "@/lib/api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, X, DollarSign, TrendingUp, Users, FileText, Eye } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({ meta: [{ title: "Panel admin — PunoClasificados" }] }),
});

type Tab = "pendientes" | "pagos" | "metricas";

function AdminPage() {
  const [tab, setTab] = useState<Tab>("pendientes");
  const [expandedPagoId, setExpandedPagoId] = useState<number | null>(null);
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.rol !== "admin")) {
      router.navigate({ to: "/" });
    }
  }, [isAuthenticated, user, authLoading, router]);

  const { data: dashboard } = useQuery({ 
    queryKey: ["admin-dashboard"], 
    queryFn: getAdminDashboard,
    enabled: !!user && user.rol === "admin",
  });

  const { data: pendientesData } = useQuery({ 
    queryKey: ["admin-anuncios", "en_revision"], 
    queryFn: () => getAdminAnuncios({ estado: "en_revision" }),
    enabled: !!user && user.rol === "admin" && tab === "pendientes",
  });

  const { data: pagosData } = useQuery({ 
    queryKey: ["admin-pagos", "en_revision"], 
    queryFn: () => getAdminPagos({ estado: "en_revision" }),
    enabled: !!user && user.rol === "admin" && tab === "pagos",
  });

  const { data: pagosHistorialData } = useQuery({ 
    queryKey: ["admin-pagos", "historial"], 
    queryFn: () => getAdminPagos({ per_page: 50 }),
    enabled: !!user && user.rol === "admin" && tab === "pagos",
  });

  const pendientes = pendientesData?.data || [];
  const pagos = pagosData?.data || [];
  const pagosHistorial = (pagosHistorialData?.data || []).filter((p: any) => p.estado !== "en_revision");

  const aprobarMut = useMutation({
    mutationFn: aprobarAnuncio,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-anuncios"] }),
  });

  const rechazarMut = useMutation({
    mutationFn: (id: number) => rechazarAnuncio(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-anuncios"] }),
  });

  const validarPagoMut = useMutation({
    mutationFn: (id: number) => validarPago(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-pagos"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
    },
  });

  const rechazarPagoMut = useMutation({
    mutationFn: ({ id, motivo }: { id: number; motivo: string }) => rechazarPago(id, motivo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-pagos"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
    },
  });

  if (authLoading || !user || user.rol !== "admin") return null;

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
          <KPI icon={<DollarSign className="h-4 w-4" />} label="Ingresos del mes" value={`S/ ${dashboard?.ingresos_mes || 0}`} />
          <KPI icon={<FileText className="h-4 w-4" />} label="Anuncios activos" value={dashboard?.anuncios_activos?.toString() || "0"} />
          <KPI icon={<TrendingUp className="h-4 w-4" />} label="Anuncios pendientes" value={dashboard?.anuncios_pendientes?.toString() || "0"} accent />
          <KPI icon={<Users className="h-4 w-4" />} label="Usuarios" value={dashboard?.usuarios_total?.toString() || "0"} />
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
                  {pendientes.map((a: any) => {
                    const imgSrc = getImageUrl(a.fotos && a.fotos.length > 0 ? a.fotos[0].url : null);
                    const catName = a.categoria?.nombre || a.categoria || "Categoría";
                    const planName = a.plan?.nombre || a.plan || "Básico";
                    return (
                      <tr key={a.id} className="border-t border-border">
                        <td className="flex items-center gap-3 px-4 py-3">
                          <img src={imgSrc} alt="" className="h-10 w-14 rounded object-cover" />
                          <div>
                            <p className="font-medium">{a.titulo}</p>
                            <p className="text-xs text-muted-foreground capitalize">{catName}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 capitalize">{planName}</td>
                        <td className="px-4 py-3">{a.usuario?.nombre}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => aprobarMut.mutate(a.id)}
                          disabled={aprobarMut.isPending}
                          className="mr-1 inline-flex items-center gap-1 rounded-md bg-success px-3 py-1.5 text-xs font-semibold text-success-foreground disabled:opacity-50"
                        ><Check className="h-3.5 w-3.5" /> Aprobar</button>
                        <button
                          onClick={() => rechazarMut.mutate(a.id)}
                          disabled={rechazarMut.isPending}
                          className="inline-flex items-center gap-1 rounded-md bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground disabled:opacity-50"
                        ><X className="h-3.5 w-3.5" /> Rechazar</button>
                      </td>
                    </tr>
                  )})}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "pagos" && (
          <div className="space-y-6">
            {/* PAGOS PENDIENTES */}
            <div className="rounded-xl border border-border bg-card p-6 text-sm">
              <h2 className="font-display text-lg font-bold text-foreground mb-1">Pagos Pendientes de Validación</h2>
              <p className="text-muted-foreground mb-4">
                Aquí aparecen los comprobantes Yape/Plin enviados por los usuarios. Revisa el anuncio y valida el pago para activarlo.
              </p>
              
              {pagos.length === 0 ? (
                <div className="p-8 text-center text-sm text-muted-foreground border border-dashed border-border rounded-lg bg-secondary/10">
                  No hay pagos pendientes por validar 🎉
                </div>
              ) : (
                <ul className="space-y-3">
                  {pagos.map((p: any) => {
                    const adTitle = p.anuncio?.titulo || p.concepto || "Pago de Anuncio";
                    const payMethodName = p.metodo_pago?.nombre || p.metodo_pago || "YAPE";
                    const planName = p.anuncio?.plan?.nombre || "Básico";
                    const compUrl = p.comprobantes && p.comprobantes.length > 0 ? p.comprobantes[0].url : null;
                    const adFotos = p.anuncio?.fotos || [];
                    const adImgSrc = adFotos.length > 0 ? getImageUrl(adFotos[0].url) : null;
                    const isExpanded = expandedPagoId === p.id;
                    
                    return (
                      <li key={p.id} className="rounded-lg border border-border bg-card p-4 transition hover:shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            {adImgSrc ? (
                              <img src={adImgSrc} alt="" className="h-12 w-16 rounded object-cover border border-border" />
                            ) : (
                              <div className="grid h-12 w-16 place-items-center rounded bg-secondary text-muted-foreground border border-border">
                                <FileText className="h-5 w-5" />
                              </div>
                            )}
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground text-base">{adTitle}</span>
                              <span className="text-xs text-muted-foreground">
                                Método: <strong className="uppercase">{payMethodName}</strong> | Plan: <strong className="capitalize">{planName}</strong> | Usuario: <strong>{p.usuario?.nombre || "N/A"}</strong>
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-base text-primary mr-2">S/ {p.monto}</span>
                            {compUrl && (
                              <a className="inline-flex items-center gap-1 rounded bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary/80 transition border border-border" href={getImageUrl(compUrl)} target="_blank" rel="noreferrer">
                                <Eye className="h-3.5 w-3.5" /> Ver comprobante
                              </a>
                            )}
                            <button
                              onClick={() => setExpandedPagoId(isExpanded ? null : p.id)}
                              className={`inline-flex items-center gap-1 rounded px-3 py-1.5 text-xs font-semibold border transition ${
                                isExpanded 
                                  ? "bg-accent/15 border-accent text-accent" 
                                  : "bg-background border-border text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              {isExpanded ? "Ocultar Anuncio" : "Ver Anuncio"}
                            </button>
                            <button 
                              onClick={() => validarPagoMut.mutate(p.id)}
                              disabled={validarPagoMut.isPending}
                              className="rounded bg-success px-3 py-1.5 text-xs font-semibold text-success-foreground hover:bg-success/90 transition disabled:opacity-50 inline-flex items-center gap-1"
                            >
                              <Check className="h-3.5 w-3.5" /> Validar
                            </button>
                            <button 
                              onClick={() => {
                                const motivo = window.prompt("Ingrese el motivo del rechazo del pago:");
                                if (motivo) {
                                  rechazarPagoMut.mutate({ id: p.id, motivo });
                                }
                              }}
                              disabled={rechazarPagoMut.isPending}
                              className="rounded bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground hover:bg-destructive/90 transition disabled:opacity-50 inline-flex items-center gap-1"
                            >
                              <X className="h-3.5 w-3.5" /> Rechazar
                            </button>
                          </div>
                        </div>
                        
                        {/* EXPANDED AD DETAILS */}
                        {isExpanded && p.anuncio && (
                          <div className="mt-4 border-t border-border pt-4 grid gap-4 sm:grid-cols-2 bg-secondary/10 p-3 rounded-md text-xs">
                            <div>
                              <p className="font-semibold text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Descripción del Anuncio</p>
                              <p className="text-foreground whitespace-pre-wrap leading-relaxed bg-background p-2 rounded border border-border">{p.anuncio.descripcion}</p>
                              
                              <p className="mt-3 font-semibold text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Detalles de Publicación</p>
                              <ul className="space-y-1 bg-background p-2 rounded border border-border">
                                <li><strong>Categoría:</strong> <span className="capitalize">{p.anuncio.categoria?.nombre || "N/A"}</span></li>
                                <li><strong>Precio del Anuncio:</strong> {p.anuncio.precio ? `S/ ${p.anuncio.precio}` : "Gratis / A consultar"}</li>
                                <li><strong>Ubicación:</strong> {p.anuncio.direccion || p.anuncio.distrito || "No especificada"}</li>
                                <li><strong>WhatsApp:</strong> <a href={`https://wa.me/${p.anuncio.whatsapp}`} target="_blank" rel="noreferrer" className="text-accent hover:underline font-semibold">{p.anuncio.whatsapp}</a></li>
                              </ul>
                            </div>
                            <div>
                              <p className="font-semibold text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Fotos que publicará ({adFotos.length})</p>
                              {adFotos.length > 0 ? (
                                <div className="grid grid-cols-3 gap-2">
                                  {adFotos.map((foto: any, idx: number) => (
                                    <a key={idx} href={getImageUrl(foto.url)} target="_blank" rel="noreferrer" className="relative block h-16 rounded overflow-hidden border border-border group hover:opacity-90">
                                      <img src={getImageUrl(foto.url)} alt="" className="h-full w-full object-cover" />
                                    </a>
                                  ))}
                                </div>
                              ) : (
                                <div className="p-3 text-center text-muted-foreground italic bg-background rounded border border-border">
                                  El usuario no subió fotos para este anuncio.
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* HISTORIAL DE PAGOS */}
            <div className="rounded-xl border border-border bg-card p-6 text-sm">
              <h2 className="font-display text-lg font-bold text-foreground mb-1">Historial de Pagos Procesados</h2>
              <p className="text-muted-foreground mb-4">
                Listado permanente de los comprobantes validados y rechazados anteriormente por la administración.
              </p>
              
              {pagosHistorial.length === 0 ? (
                <div className="p-8 text-center text-sm text-muted-foreground border border-dashed border-border rounded-lg bg-secondary/10">
                  No hay pagos procesados en el historial aún.
                </div>
              ) : (
                <ul className="space-y-3">
                  {pagosHistorial.map((p: any) => {
                    const adTitle = p.anuncio?.titulo || p.concepto || "Pago de Anuncio";
                    const payMethodName = p.metodo_pago?.nombre || p.metodo_pago || "YAPE";
                    const planName = p.anuncio?.plan?.nombre || "Básico";
                    const compUrl = p.comprobantes && p.comprobantes.length > 0 ? p.comprobantes[0].url : null;
                    const adFotos = p.anuncio?.fotos || [];
                    const adImgSrc = adFotos.length > 0 ? getImageUrl(adFotos[0].url) : null;
                    const isExpanded = expandedPagoId === p.id;
                    const isAprobado = p.estado === "aprobado";
                    
                    return (
                      <li key={p.id} className="rounded-lg border border-border bg-secondary/10 p-4 opacity-90 transition hover:opacity-100 hover:shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            {adImgSrc ? (
                              <img src={adImgSrc} alt="" className="h-10 w-14 rounded object-cover border border-border" />
                            ) : (
                              <div className="grid h-10 w-14 place-items-center rounded bg-background text-muted-foreground border border-border">
                                <FileText className="h-4 w-4" />
                              </div>
                            )}
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground text-sm flex items-center gap-2">
                                {adTitle}
                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  isAprobado 
                                    ? "bg-success/15 text-success border border-success/30" 
                                    : "bg-destructive/15 text-destructive border border-destructive/30"
                                }`}>
                                  {isAprobado ? "Aprobado" : "Rechazado"}
                                </span>
                              </span>
                              <span className="text-xs text-muted-foreground">
                                Método: <strong className="uppercase">{payMethodName}</strong> | Plan: <strong className="capitalize">{planName}</strong> | Usuario: <strong>{p.usuario?.nombre || "N/A"}</strong>
                              </span>
                              {p.notas_admin && (
                                <span className="text-xs text-muted-foreground mt-0.5">
                                  Nota Admin: <em className="text-foreground/80">"{p.notas_admin}"</em>
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-foreground mr-2">S/ {p.monto}</span>
                            {compUrl && (
                              <a className="inline-flex items-center gap-1 rounded bg-background px-2.5 py-1 text-xs font-semibold text-foreground hover:bg-secondary transition border border-border" href={getImageUrl(compUrl)} target="_blank" rel="noreferrer">
                                <Eye className="h-3 w-3" /> Ver comprobante
                              </a>
                            )}
                            <button
                              onClick={() => setExpandedPagoId(isExpanded ? null : p.id)}
                              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold border transition ${
                                isExpanded 
                                  ? "bg-accent/15 border-accent text-accent" 
                                  : "bg-background border-border text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              {isExpanded ? "Ocultar" : "Ver Anuncio"}
                            </button>
                          </div>
                        </div>
                        
                        {/* EXPANDED AD DETAILS */}
                        {isExpanded && p.anuncio && (
                          <div className="mt-3 border-t border-border/60 pt-3 grid gap-4 sm:grid-cols-2 bg-background p-3 rounded-md text-xs">
                            <div>
                              <p className="font-semibold text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Descripción del Anuncio</p>
                              <p className="text-foreground whitespace-pre-wrap leading-relaxed bg-secondary/20 p-2 rounded border border-border/60">{p.anuncio.descripcion}</p>
                              
                              <p className="mt-2 font-semibold text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Detalles de Publicación</p>
                              <ul className="space-y-1 bg-secondary/20 p-2 rounded border border-border/60">
                                <li><strong>Categoría:</strong> <span className="capitalize">{p.anuncio.categoria?.nombre || "N/A"}</span></li>
                                <li><strong>Precio del Anuncio:</strong> {p.anuncio.precio ? `S/ ${p.anuncio.precio}` : "Gratis / A consultar"}</li>
                                <li><strong>Ubicación:</strong> {p.anuncio.direccion || p.anuncio.distrito || "No especificada"}</li>
                                <li><strong>WhatsApp:</strong> <a href={`https://wa.me/${p.anuncio.whatsapp}`} target="_blank" rel="noreferrer" className="text-accent hover:underline font-semibold">{p.anuncio.whatsapp}</a></li>
                              </ul>
                            </div>
                            <div>
                              <p className="font-semibold text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Fotos publicadas ({adFotos.length})</p>
                              {adFotos.length > 0 ? (
                                <div className="grid grid-cols-3 gap-2">
                                  {adFotos.map((foto: any, idx: number) => (
                                    <a key={idx} href={getImageUrl(foto.url)} target="_blank" rel="noreferrer" className="relative block h-14 rounded overflow-hidden border border-border group hover:opacity-90">
                                      <img src={getImageUrl(foto.url)} alt="" className="h-full w-full object-cover" />
                                    </a>
                                  ))}
                                </div>
                              ) : (
                                <div className="p-3 text-center text-muted-foreground italic bg-secondary/20 rounded border border-border/60">
                                  El usuario no subió fotos para este anuncio.
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {tab === "metricas" && (
          <div className="mt-4 rounded-xl border border-border bg-card p-6 text-sm text-center">
            Métricas detalladas próximamente...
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
