import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PLANES, type Plan } from "@/lib/api";
import { Crown, Star, Check, Upload, ArrowRight, Smartphone, CreditCard } from "lucide-react";

export const Route = createFileRoute("/publicar")({
  component: PublishPage,
  head: () => ({ meta: [{ title: "Publicar anuncio — PunoClasificados" }] }),
});

type Step = 1 | 2 | 3 | 4;

function PublishPage() {
  const [step, setStep] = useState<Step>(1);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [metodo, setMetodo] = useState<"yape" | "plin" | "tarjeta">("yape");
  const [form, setForm] = useState({
    titulo: "", descripcion: "", categoria: "cuartos",
    precio: "", ubicacion: "", whatsapp: "",
  });
  const [comprobante, setComprobante] = useState<File | null>(null);
  const [enviado, setEnviado] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground">Publica tu anuncio</h1>
        <p className="mt-1 text-muted-foreground">4 pasos rápidos. Tu anuncio se activa cuando validamos el pago.</p>

        <Steps current={step} />

        {step === 1 && (
          <section className="mt-6 grid gap-4 sm:grid-cols-3">
            {PLANES.map((p) => {
              const isPremium = p.id === "premium";
              const isDest = p.id === "destacado";
              return (
                <button
                  key={p.id}
                  onClick={() => { setPlan(p); setStep(2); }}
                  className={`relative flex flex-col rounded-xl border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)] ${
                    isPremium ? "border-premium ring-1 ring-premium/40" : isDest ? "border-accent" : "border-border"
                  }`}
                >
                  {isPremium && (
                    <span className="absolute -top-2.5 left-4 inline-flex items-center gap-1 rounded-full bg-[var(--gradient-premium)] px-2.5 py-0.5 text-[11px] font-bold text-premium-foreground shadow">
                      <Crown className="h-3 w-3" /> Recomendado
                    </span>
                  )}
                  <div className="flex items-center gap-2">
                    {isPremium ? <Crown className="h-4 w-4 text-premium" /> : isDest ? <Star className="h-4 w-4 text-accent" /> : null}
                    <p className="font-display text-lg font-bold text-foreground">{p.nombre}</p>
                  </div>
                  <div className="mt-2 text-3xl font-bold text-primary">
                    S/ {p.precio}<span className="text-sm font-normal text-muted-foreground"> / {p.duracion_dias} días</span>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {p.beneficios.map((b) => (
                      <li key={b} className="flex gap-2 text-foreground/80">
                        <Check className="h-4 w-4 shrink-0 text-success" /> {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Elegir <ArrowRight className="h-4 w-4" />
                  </div>
                </button>
              );
            })}
          </section>
        )}

        {step === 2 && plan && (
          <section className="mt-6 space-y-4 rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">Datos del anuncio</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Categoría">
                <select
                  className="input"
                  value={form.categoria}
                  onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                >
                  <option value="cuartos">Alquiler de cuarto</option>
                  <option value="trabajos">Trabajo / empleo</option>
                  <option value="servicios">Servicio / aviso</option>
                </select>
              </Field>
              <Field label="Precio (S/)">
                <input className="input" type="number" value={form.precio}
                  onChange={(e) => setForm({ ...form, precio: e.target.value })} />
              </Field>
            </div>
            <Field label="Título del anuncio">
              <input className="input" placeholder="Ej: Habitación amoblada cerca a UNA"
                value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} />
            </Field>
            <Field label="Descripción">
              <textarea className="input min-h-28" placeholder="Detalles, servicios incluidos, horarios..."
                value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Ubicación (distrito o referencia)">
                <input className="input" placeholder="Salcedo, Av. El Sol..."
                  value={form.ubicacion} onChange={(e) => setForm({ ...form, ubicacion: e.target.value })} />
              </Field>
              <Field label="WhatsApp (formato 51 + 9 dígitos)">
                <input className="input" placeholder="51987654321"
                  value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
              </Field>
            </div>
            <div className="rounded-md border border-dashed border-border bg-secondary/40 p-4 text-sm text-muted-foreground">
              <Upload className="mb-1 h-4 w-4" /> Las imágenes (hasta {plan.max_imagenes}) se suben tras validar el pago.
            </div>
            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="text-sm text-muted-foreground hover:text-foreground">← Cambiar plan</button>
              <button
                onClick={() => setStep(3)}
                disabled={!form.titulo || !form.whatsapp}
                className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-accent-foreground disabled:opacity-50"
              >
                Continuar al pago
              </button>
            </div>
          </section>
        )}

        {step === 3 && plan && (
          <section className="mt-6 rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">Paga S/ {plan.precio} — plan {plan.nombre}</h2>
            <p className="text-sm text-muted-foreground">Elige tu método de pago y sube tu comprobante.</p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {(["yape", "plin", "tarjeta"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMetodo(m)}
                  className={`flex flex-col items-center gap-1 rounded-lg border p-3 text-sm capitalize transition ${
                    metodo === m ? "border-accent bg-accent/5 text-accent" : "border-border text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {m === "tarjeta" ? <CreditCard className="h-5 w-5" /> : <Smartphone className="h-5 w-5" />}
                  {m}
                </button>
              ))}
            </div>

            {metodo !== "tarjeta" ? (
              <div className="mt-5 rounded-lg border border-border bg-secondary/40 p-5 text-center">
                <p className="text-sm text-muted-foreground">Realiza el {metodo === "yape" ? "Yape" : "Plin"} al número:</p>
                <p className="my-1 font-display text-3xl font-bold text-primary">987 654 321</p>
                <p className="text-sm">a nombre de <strong>PunoClasificados SAC</strong></p>
                <p className="mt-2 text-sm">Monto: <strong>S/ {plan.precio}.00</strong></p>
              </div>
            ) : (
              <div className="mt-5 rounded-lg border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
                Pago con tarjeta vía Culqi / Mercado Pago — disponible próximamente.
              </div>
            )}

            <div className="mt-5">
              <label className="text-sm font-medium">Sube tu comprobante (captura o PDF)</label>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => setComprobante(e.target.files?.[0] ?? null)}
                className="mt-1 block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-primary-foreground"
              />
              {comprobante && <p className="mt-1 text-xs text-success">Adjunto: {comprobante.name}</p>}
            </div>

            <div className="mt-6 flex justify-between">
              <button onClick={() => setStep(2)} className="text-sm text-muted-foreground hover:text-foreground">← Atrás</button>
              <button
                onClick={() => { setEnviado(true); setStep(4); }}
                disabled={!comprobante && metodo !== "tarjeta"}
                className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-accent-foreground disabled:opacity-50"
              >
                Enviar para validación
              </button>
            </div>
          </section>
        )}

        {step === 4 && enviado && plan && (
          <section className="mt-6 rounded-xl border border-success/30 bg-success/5 p-8 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success text-success-foreground">
              <Check className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold">¡Comprobante enviado!</h2>
            <p className="mt-2 text-muted-foreground">
              Tu anuncio entra en cola. Un administrador valida tu pago — normalmente en menos de 2 horas en horario de oficina — y tu anuncio se publica al instante.
            </p>
            <div className="mt-4 inline-block rounded-lg border border-border bg-card px-4 py-2 text-left text-sm">
              <p><strong>Plan:</strong> {plan.nombre}</p>
              <p><strong>Duración:</strong> {plan.duracion_dias} días</p>
              <p><strong>Estado:</strong> Pendiente de validación</p>
            </div>
            <div className="mt-6">
              <Link to="/" className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground">Volver al inicio</Link>
            </div>
          </section>
        )}
      </div>
      <Footer />

      <style>{`.input { width:100%; border:1px solid var(--color-border); background: var(--color-background); border-radius: var(--radius-md); padding: 0.55rem 0.75rem; font-size: 0.875rem; color: var(--color-foreground); }
      .input:focus { outline: 2px solid var(--color-ring); outline-offset: 1px; }`}</style>
    </div>
  );
}

function Steps({ current }: { current: Step }) {
  const labels = ["Plan", "Datos", "Pago", "Listo"];
  return (
    <ol className="mt-6 flex items-center gap-2 text-xs">
      {labels.map((l, i) => {
        const n = (i + 1) as Step;
        const done = current > n;
        const active = current === n;
        return (
          <li key={l} className="flex flex-1 items-center gap-2">
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-bold ${
              done ? "bg-success text-success-foreground" : active ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
            }`}>{done ? "✓" : n}</span>
            <span className={`font-medium ${active ? "text-foreground" : "text-muted-foreground"}`}>{l}</span>
            {i < 3 && <span className="ml-1 h-px flex-1 bg-border" />}
          </li>
        );
      })}
    </ol>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}
