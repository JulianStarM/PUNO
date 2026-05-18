import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { API_URL, csrfCookie } from "@/lib/api";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Ingresar — PunoClasificados" }] }),
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await csrfCookie();
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim(), password: password.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Error al iniciar sesión");
      }

      login(data.token, data.user);
      
      // Redirect to /admin if user is admin, otherwise to /publicar or home
      if (data.user.rol === "admin") {
        router.navigate({ to: "/admin" });
      } else {
        router.navigate({ to: "/publicar" });
      }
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
        <h1 className="font-display text-3xl font-bold">Ingresa a tu cuenta</h1>
        <p className="text-sm text-muted-foreground">Gestiona tus anuncios, renueva o publica uno nuevo.</p>

        <form onSubmit={handleLogin} className="mt-2 space-y-3 rounded-xl border border-border bg-card p-5">
          {error && <div className="rounded bg-destructive/15 p-3 text-sm text-destructive">{error}</div>}
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Correo</span>
            <input 
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" 
              placeholder="tu@correo.com" 
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Contraseña</span>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" 
            />
          </label>
          <button disabled={loading} type="submit" className="w-full rounded-lg bg-primary py-2.5 font-semibold text-primary-foreground disabled:opacity-50">
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
          <p className="text-center text-xs text-muted-foreground mt-4">
            ¿No tienes cuenta? Contacta al administrador para crear una.
          </p>
        </form>
      </div>
      <Footer />
    </div>
  );
}
