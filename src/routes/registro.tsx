import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { API_URL, csrfCookie } from "@/lib/api";

export const Route = createFileRoute("/registro")({
  component: RegistroPage,
  head: () => ({ meta: [{ title: "Regístrate — PunoClasificados" }] }),
});

function RegistroPage() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (password !== passwordConfirmation) {
      setError("Las contraseñas no coinciden.");
      setLoading(false);
      return;
    }

    try {
      await csrfCookie();
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          apellido,
          email,
          password,
          password_confirmation: passwordConfirmation,
          whatsapp: whatsapp ? `51${whatsapp}` : undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Error al registrarse.");
      }

      setSuccess(true);
      login(data.token, data.user);
      
      setTimeout(() => {
        router.navigate({ to: "/publicar" });
      }, 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto grid max-w-md gap-4 px-4 py-12">
        <h1 className="font-display text-3xl font-bold text-center">Crea tu cuenta</h1>
        <p className="text-sm text-muted-foreground text-center">
          Únete hoy a la comunidad más grande de Puno y publica tus anuncios al instante.
        </p>

        {success ? (
          <div className="mt-4 rounded-xl border border-success/30 bg-success/15 p-6 text-center text-success">
            <h2 className="text-lg font-bold mb-2">¡Registro Exitoso!</h2>
            <p className="text-sm">Redireccionando al portal de publicaciones...</p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="mt-2 space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm">
            {error && <div className="rounded-lg bg-destructive/15 p-3 text-sm text-destructive font-medium">{error}</div>}
            
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="mb-1 block font-medium">Nombre</span>
                <input 
                  type="text"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                  placeholder="Juan" 
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium">Apellido</span>
                <input 
                  type="text"
                  required
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                  placeholder="Pérez" 
                />
              </label>
            </div>

            <label className="block text-sm">
              <span className="mb-1 block font-medium">Correo Electrónico</span>
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                placeholder="tu@correo.com" 
              />
            </label>

            <label className="block text-sm">
              <span className="mb-1 block font-medium">WhatsApp (Opcional)</span>
              <div className="relative">
                <span className="absolute left-3 top-2 text-sm text-muted-foreground font-medium">+51</span>
                <input 
                  type="tel"
                  maxLength={9}
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ""))}
                  className="w-full rounded-md border border-border bg-background pl-12 pr-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                  placeholder="987654321" 
                />
              </div>
            </label>

            <label className="block text-sm">
              <span className="mb-1 block font-medium">Contraseña</span>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                placeholder="Min. 6 caracteres"
              />
            </label>

            <label className="block text-sm">
              <span className="mb-1 block font-medium">Confirmar Contraseña</span>
              <input 
                type="password" 
                required
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
              />
            </label>

            <button disabled={loading} type="submit" className="w-full rounded-lg bg-primary py-2.5 font-semibold text-primary-foreground hover:bg-primary/95 transition disabled:opacity-50 mt-2">
              {loading ? "Creando cuenta..." : "Crear Cuenta"}
            </button>

            <p className="text-center text-xs text-muted-foreground mt-4">
              ¿Ya tienes cuenta?{" "}
              <Link to="/login" className="text-primary font-semibold hover:underline">
                Inicia sesión aquí
              </Link>
            </p>
          </form>
        )}
      </div>
      <Footer />
    </div>
  );
}
