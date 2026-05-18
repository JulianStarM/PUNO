// API client for PunoClasificados PHP backend.
// Configure VITE_API_URL (e.g. http://localhost/puno1-api) — falls back to mock data.

export const API_URL = import.meta.env.VITE_API_URL || "";
export const USE_MOCK = !API_URL;

export type Categoria = "cuartos" | "trabajos" | "servicios";

export type Anuncio = {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: Categoria;
  subcategoria?: string;
  precio: number | null;
  moneda: "PEN" | "USD";
  ubicacion: string;
  distrito?: string;
  whatsapp: string;
  imagenes: string[];
  destacado: boolean;
  premium: boolean;
  plan: "basico" | "destacado" | "premium";
  vistas: number;
  estado: "pendiente" | "aprobado" | "rechazado" | "expirado";
  publicado_en: string;
  expira_en: string;
  usuario: { id: number; nombre: string; verificado: boolean };
};

const IMG = (seed: string, w = 800, h = 600) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

const MOCK: Anuncio[] = [
  {
    id: 1, titulo: "Habitación amoblada cerca a UNA Puno",
    descripcion: "Cuarto independiente con baño propio, agua caliente, wifi 100mb. Ideal estudiantes. A 5 min caminando de la UNA.",
    categoria: "cuartos", subcategoria: "Habitación independiente",
    precio: 350, moneda: "PEN", ubicacion: "Av. El Sol, Puno", distrito: "Puno",
    whatsapp: "51987654321",
    imagenes: [IMG("photo-1522708323590-d24dbb6b0267"), IMG("photo-1505693416388-ac5ce068fe85"), IMG("photo-1560448204-e02f11c3d0e2")],
    destacado: true, premium: true, plan: "premium", vistas: 1284,
    estado: "aprobado", publicado_en: "2026-05-10", expira_en: "2026-06-10",
    usuario: { id: 2, nombre: "María Q.", verificado: true },
  },
  {
    id: 2, titulo: "Mozo/a para restaurante en Jirón Lima",
    descripcion: "Buscamos mozo/a tiempo completo. Turno tarde-noche. Pago semanal + propinas. Experiencia mínima 6 meses.",
    categoria: "trabajos", subcategoria: "Restaurante",
    precio: 1200, moneda: "PEN", ubicacion: "Jr. Lima 458", distrito: "Puno",
    whatsapp: "51912345678",
    imagenes: [IMG("photo-1414235077428-338989a2e8c0")],
    destacado: true, premium: false, plan: "destacado", vistas: 532,
    estado: "aprobado", publicado_en: "2026-05-12", expira_en: "2026-06-12",
    usuario: { id: 3, nombre: "Resto El Balcón", verificado: true },
  },
  {
    id: 3, titulo: "Servicio técnico de laptops y PCs a domicilio",
    descripcion: "Reparación, formateo, instalación de programas. Atención en Puno y Juliaca. Garantía escrita.",
    categoria: "servicios", subcategoria: "Tecnología",
    precio: 40, moneda: "PEN", ubicacion: "Toda la ciudad", distrito: "Puno",
    whatsapp: "51998877665",
    imagenes: [IMG("photo-1517336714731-489689fd1ca8")],
    destacado: false, premium: false, plan: "basico", vistas: 198,
    estado: "aprobado", publicado_en: "2026-05-14", expira_en: "2026-06-14",
    usuario: { id: 4, nombre: "TecPuno", verificado: false },
  },
  {
    id: 4, titulo: "Mini departamento 1 dormitorio - Salcedo",
    descripcion: "Sala-comedor, kitchenette, baño, dormitorio. Recién pintado. Incluye servicios básicos.",
    categoria: "cuartos", subcategoria: "Mini departamento",
    precio: 650, moneda: "PEN", ubicacion: "Salcedo", distrito: "Puno",
    whatsapp: "51955443322",
    imagenes: [IMG("photo-1502672260266-1c1ef2d93688"), IMG("photo-1493809842364-78817add7ffb")],
    destacado: false, premium: false, plan: "basico", vistas: 87,
    estado: "aprobado", publicado_en: "2026-05-15", expira_en: "2026-06-15",
    usuario: { id: 5, nombre: "Carlos M.", verificado: false },
  },
  {
    id: 5, titulo: "Cajero/a turno mañana - minimarket céntrico",
    descripcion: "S/. 1100 mensual + bonos. De lunes a sábado, 6 am a 2 pm. Presentarse con DNI.",
    categoria: "trabajos", subcategoria: "Ventas",
    precio: 1100, moneda: "PEN", ubicacion: "Jr. Tacna", distrito: "Puno",
    whatsapp: "51933221100",
    imagenes: [IMG("photo-1556740738-b6a63e27c4df")],
    destacado: false, premium: false, plan: "basico", vistas: 264,
    estado: "aprobado", publicado_en: "2026-05-13", expira_en: "2026-06-13",
    usuario: { id: 6, nombre: "Minimarket Sol", verificado: false },
  },
  {
    id: 6, titulo: "Clases particulares de Cálculo y Física - universitarios",
    descripcion: "Ingeniero docente, 8 años de experiencia. Clases presenciales o virtuales. Primera clase gratis.",
    categoria: "servicios", subcategoria: "Educación",
    precio: 25, moneda: "PEN", ubicacion: "Centro de Puno", distrito: "Puno",
    whatsapp: "51977665544",
    imagenes: [IMG("photo-1503676260728-1c00da094a0b")],
    destacado: true, premium: false, plan: "destacado", vistas: 421,
    estado: "aprobado", publicado_en: "2026-05-11", expira_en: "2026-06-11",
    usuario: { id: 7, nombre: "Ing. Quispe", verificado: true },
  },
];

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  
  const headers: Record<string, string> = {
    "Accept": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {}),
  };

  if (!(init?.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const options: RequestInit = {
    ...init,
    headers: {
      ...headers,
      ...(init?.headers || {}),
    },
    credentials: "include", // Required for Sanctum cookie auth
  };

  const res = await fetch(`${API_URL}${path}`, options);
  
  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || `API Error: ${res.status}`);
  }
  
  // Si no hay contenido (ej. logout), retornar vacio
  if (res.status === 204) return {} as T;
  
  return res.json();
}

export async function csrfCookie() {
  if (USE_MOCK) return;
  // Llamar al endpoint de Sanctum para establecer la cookie XSRF-TOKEN
  const res = await fetch(`${API_URL.replace('/api', '')}/sanctum/csrf-cookie`, {
    method: "GET",
    headers: { "Accept": "application/json" },
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to initialize CSRF");
}

export async function listarAnuncios(params: {
  categoria?: Categoria | "todos";
  q?: string;
  distrito?: string;
  estado?: string;
  destacadosPrimero?: boolean;
} = {}): Promise<Anuncio[]> {
  if (USE_MOCK) {
    let r = [...MOCK];
    if (params.categoria && params.categoria !== "todos")
      r = r.filter((a) => a.categoria === params.categoria);
    if (params.q) {
      const q = params.q.toLowerCase();
      r = r.filter((a) => a.titulo.toLowerCase().includes(q) || a.descripcion.toLowerCase().includes(q));
    }
    if (params.distrito) r = r.filter((a) => a.distrito === params.distrito);
    if (params.destacadosPrimero ?? true)
      r.sort((a, b) => Number(b.premium) - Number(a.premium) || Number(b.destacado) - Number(a.destacado));
    return r;
  }
  const qs = new URLSearchParams(params as Record<string, string>).toString();
  const response = await req<Anuncio[] | { data: Anuncio[] }>(`/anuncios?${qs}`);
  // Handle paginated or unpaginated response
  return Array.isArray(response) ? response : response.data;
}

export async function obtenerAnuncio(id: number): Promise<Anuncio | null> {
  if (USE_MOCK) return MOCK.find((a) => a.id === id) ?? null;
  return req<Anuncio>(`/anuncios/${id}`);
}

export async function obtenerCategorias(): Promise<any[]> {
  if (USE_MOCK) return [];
  return req<any[]>('/categorias');
}

export async function obtenerPlanes(): Promise<Plan[]> {
  if (USE_MOCK) return PLANES;
  return req<Plan[]>('/planes');
}

// ==========================================
// User Profile & Auth
// ==========================================

export async function getUserProfile() {
  if (USE_MOCK) return { id: 1, nombre: 'Demo User', email: 'demo@demo.com', rol: 'user' };
  const data = await req<{user: any}>('/auth/me');
  return data.user;
}

// ==========================================
// Anuncios & Pagos
// ==========================================

export async function crearAnuncio(data: any) {
  if (USE_MOCK) return { anuncio: { id: Date.now(), ...data }, message: "Mock creado" };
  return req<any>('/anuncios', {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function subirFotosAnuncio(anuncioId: number | string, files: File[]) {
  if (USE_MOCK) return { message: "Mock imagenes subidas" };
  const fd = new FormData();
  files.forEach((file) => {
    fd.append("imagenes[]", file);
  });
  return req<any>(`/anuncios/${anuncioId}/imagenes`, {
    method: "POST",
    body: fd,
  });
}

export async function crearPago(formData: FormData) {
  if (USE_MOCK) return { message: "Mock pago creado" };
  return req<any>('/pagos', {
    method: "POST",
    body: formData,
  });
}

// ==========================================
// Admin
// ==========================================

export async function getAdminDashboard() {
  if (USE_MOCK) return { ingresos_mes: 1500, anuncios_activos: 120, anuncios_pendientes: 5, pagos_pendientes: 3, usuarios_total: 42 };
  return req<any>('/admin/dashboard');
}

export async function getAdminAnuncios(params?: { estado?: string; per_page?: number }) {
  if (USE_MOCK) return { data: MOCK, meta: { current_page: 1, last_page: 1, total: MOCK.length } };
  const qs = params ? new URLSearchParams(params as Record<string, string>).toString() : '';
  return req<{data: Anuncio[], meta: any}>(`/admin/anuncios?${qs}`);
}

export async function aprobarAnuncio(id: number) {
  if (USE_MOCK) return { message: "Aprobado mock" };
  return req<{anuncio: Anuncio, message: string}>(`/admin/anuncios/${id}/aprobar`, { method: "PUT" });
}

export async function rechazarAnuncio(id: number, motivo?: string) {
  if (USE_MOCK) return { message: "Rechazado mock" };
  return req<{anuncio: Anuncio, message: string}>(`/admin/anuncios/${id}/rechazar`, {
    method: "PUT",
    body: JSON.stringify({ motivo }),
  });
}

export async function getAdminPagos(params?: { estado?: string; per_page?: number }) {
  if (USE_MOCK) return { data: [], meta: { current_page: 1, last_page: 1, total: 0 } };
  const qs = params ? new URLSearchParams(params as Record<string, string>).toString() : '';
  return req<{data: any[], meta: any}>(`/admin/pagos?${qs}`);
}

export async function validarPago(id: number, notas?: string) {
  if (USE_MOCK) return { message: "Validado mock" };
  return req<any>(`/admin/pagos/${id}/validar`, {
    method: "PUT",
    body: JSON.stringify({ notas }),
  });
}

export async function rechazarPago(id: number, motivo?: string) {
  if (USE_MOCK) return { message: "Rechazado mock" };
  return req<any>(`/admin/pagos/${id}/rechazar`, {
    method: "PUT",
    body: JSON.stringify({ motivo }),
  });
}

export function getImageUrl(url: string | null | undefined): string {
  if (!url) return "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&h=600&q=80";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
    return url;
  }
  const cleanUrl = url.startsWith("/") ? url : `/${url}`;
  const backendBase = API_URL.replace(/\/api$/, "");
  return `${backendBase}${cleanUrl}`;
}

// ==========================================
// Mock Data definitions below
// ==========================================
export type Plan = {
  id: "basico" | "destacado" | "premium";
  nombre: string;
  precio: number;
  duracion_dias: number;
  max_imagenes: number;
  beneficios: string[];
  destacado: boolean;
  premium: boolean;
};

export const PLANES: Plan[] = [
  {
    id: "basico", nombre: "Básico", precio: 5, duracion_dias: 15, max_imagenes: 3,
    beneficios: ["15 días de publicación", "Hasta 3 fotos", "Listado estándar", "Contacto por WhatsApp"],
    destacado: false, premium: false,
  },
  {
    id: "destacado", nombre: "Destacado", precio: 15, duracion_dias: 30, max_imagenes: 6,
    beneficios: ["30 días de publicación", "Hasta 6 fotos", "Aparece primero en búsquedas", "Insignia 'Destacado'", "Soporte por WhatsApp"],
    destacado: true, premium: false,
  },
  {
    id: "premium", nombre: "Premium", precio: 35, duracion_dias: 45, max_imagenes: 12,
    beneficios: ["45 días de publicación", "Hasta 12 fotos", "Portada de la home", "Insignia dorada Premium", "Estadísticas avanzadas", "Renovación con 20% dto."],
    destacado: true, premium: true,
  },
];

