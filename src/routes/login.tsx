import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Ingresar — PunoClasificados" }] }),
});

function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto grid max-w-md gap-4 px-4 py-12">
        <h1 className="font-display text-3xl font-bold">Ingresa a tu cuenta</h1>
        <p className="text-sm text-muted-foreground">Gestiona tus anuncios, renueva o publica uno nuevo.</p>

        <form className="mt-2 space-y-3 rounded-xl border border-border bg-card p-5">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Correo o WhatsApp</span>
            <input className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" placeholder="tu@correo.com" />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Contraseña</span>
            <input type="password" className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
          </label>
          <button type="button" className="w-full rounded-lg bg-primary py-2.5 font-semibold text-primary-foreground">Ingresar</button>
          <button type="button" className="w-full rounded-lg border border-border bg-background py-2.5 text-sm font-medium text-foreground hover:bg-secondary">
            Continuar con Google
          </button>
          <p className="text-center text-xs text-muted-foreground">
            ¿No tienes cuenta? <Link to="/publicar" className="font-semibold text-accent">Publica y crea tu cuenta</Link>
          </p>
        </form>
      </div>
      <Footer />
    </div>
  );
}
