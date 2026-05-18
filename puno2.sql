-- ============================================================
--  PUNO CLASIFICADOS v2.0 — SCRIPT COMPLETO
--  Compatible: MariaDB 10.4.x (XAMPP)
--  Base de datos: puno2 (VACIA)
--  Orden: tablas sin FKs primero, luego dependientes
-- ============================================================

DROP DATABASE IF EXISTS puno2;
CREATE DATABASE IF NOT EXISTS puno2
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE puno2;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = '';

-- ============================================================
-- 01. roles
-- ============================================================
CREATE TABLE IF NOT EXISTS roles (
    id          TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre      VARCHAR(60)      NOT NULL,
    slug        VARCHAR(60)      NOT NULL,
    descripcion VARCHAR(255)     NULL,
    activo      TINYINT(1)       NOT NULL DEFAULT 1,
    creado_en   TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_roles_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO roles (id, nombre, slug, descripcion) VALUES
    (1, 'Administrador', 'admin',     'Acceso total al sistema'),
    (2, 'Moderador',     'moderador', 'Modera anuncios y reportes'),
    (3, 'Usuario',       'usuario',   'Usuario registrado normal');


-- ============================================================
-- 02. usuarios
-- ============================================================
CREATE TABLE IF NOT EXISTS usuarios (
    id              BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    rol_id          TINYINT UNSIGNED NOT NULL DEFAULT 3,
    nombre          VARCHAR(80)      NOT NULL,
    apellido        VARCHAR(80)      NOT NULL,
    email           VARCHAR(191)     NOT NULL,
    email_verified  TINYINT(1)       NOT NULL DEFAULT 0,
    password        VARCHAR(255)     NOT NULL,
    avatar_url      VARCHAR(500)     NULL,
    telefono        VARCHAR(20)      NULL,
    whatsapp        VARCHAR(20)      NULL,
    ciudad          VARCHAR(80)      NULL DEFAULT 'Puno',
    departamento    VARCHAR(80)      NULL DEFAULT 'Puno',
    activo          TINYINT(1)       NOT NULL DEFAULT 1,
    bloqueado       TINYINT(1)       NOT NULL DEFAULT 0,
    motivo_bloqueo  VARCHAR(255)     NULL,
    bloqueado_en    TIMESTAMP        NULL,
    reputacion      DECIMAL(3,1)     NOT NULL DEFAULT 5.0,
    total_ventas    INT UNSIGNED     NOT NULL DEFAULT 0,
    remember_token  VARCHAR(100)     NULL,
    eliminado_en    TIMESTAMP        NULL,
    creado_en       TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en  TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_usuarios_email (email),
    KEY idx_usuarios_rol      (rol_id),
    KEY idx_usuarios_activo   (activo),
    KEY idx_usuarios_ciudad   (ciudad),
    KEY idx_usuarios_eliminado(eliminado_en),

    CONSTRAINT fk_usuarios_rol FOREIGN KEY (rol_id)
        REFERENCES roles (id) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 03. categorias
-- ============================================================
CREATE TABLE IF NOT EXISTS categorias (
    id          SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    parent_id   SMALLINT UNSIGNED NULL,
    nombre      VARCHAR(80)       NOT NULL,
    slug        VARCHAR(80)       NOT NULL,
    icono       VARCHAR(80)       NULL,
    color_hex   VARCHAR(7)        NULL DEFAULT '#3B82F6',
    descripcion VARCHAR(255)      NULL,
    activo      TINYINT(1)        NOT NULL DEFAULT 1,
    orden       TINYINT UNSIGNED  NOT NULL DEFAULT 0,
    creado_en   TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_categorias_slug (slug),
    KEY idx_categorias_parent (parent_id),

    CONSTRAINT fk_categorias_parent FOREIGN KEY (parent_id)
        REFERENCES categorias (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO categorias (id, parent_id, nombre, slug, icono, orden) VALUES
    (1,  NULL, 'Inmuebles',          'inmuebles',          'home',          1),
    (2,  NULL, 'Vehiculos',          'vehiculos',          'car',           2),
    (3,  NULL, 'Empleos',            'empleos',            'briefcase',     3),
    (4,  NULL, 'Servicios',          'servicios',          'wrench',        4),
    (5,  NULL, 'Electronica',        'electronica',        'smartphone',    5),
    (6,  NULL, 'Ropa y Accesorios',  'ropa-accesorios',    'shopping-bag',  6),
    (7,  NULL, 'Hogar y Jardin',     'hogar-jardin',       'sofa',          7),
    (8,  NULL, 'Deportes',           'deportes',           'activity',      8),
    (9,  NULL, 'Educacion',          'educacion',          'book',          9),
    (10, NULL, 'Otros',              'otros',              'grid',         10),
    -- Sub-categorias de Inmuebles
    (11, 1,   'Alquiler Cuartos',    'alquiler-cuartos',   'key',           1),
    (12, 1,   'Venta Casas',         'venta-casas',        'home',          2),
    (13, 1,   'Alquiler Locales',    'alquiler-locales',   'store',         3),
    (14, 1,   'Terrenos',            'terrenos',           'map',           4),
    -- Sub-categorias de Vehiculos
    (15, 2,   'Autos',               'autos',              'car',           1),
    (16, 2,   'Motos',               'motos',              'zap',           2),
    (17, 2,   'Mototaxis',           'mototaxis',          'truck',         3);


-- ============================================================
-- 04. planes_destacados
-- ============================================================
CREATE TABLE IF NOT EXISTS planes_destacados (
    id             TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre         VARCHAR(80)      NOT NULL,
    slug           VARCHAR(80)      NOT NULL,
    descripcion    TEXT             NULL,
    precio         DECIMAL(8,2)     NOT NULL,
    moneda         CHAR(3)          NOT NULL DEFAULT 'PEN',
    duracion_dias  TINYINT UNSIGNED NOT NULL DEFAULT 30,
    max_fotos      TINYINT UNSIGNED NOT NULL DEFAULT 5,
    destacado      TINYINT(1)       NOT NULL DEFAULT 0,
    badge_texto    VARCHAR(40)      NULL,
    badge_color    VARCHAR(7)       NULL DEFAULT '#F59E0B',
    activo         TINYINT(1)       NOT NULL DEFAULT 1,
    orden          TINYINT UNSIGNED NOT NULL DEFAULT 0,
    creado_en      TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_planes_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO planes_destacados (id, nombre, slug, descripcion, precio, duracion_dias, max_fotos, destacado, badge_texto, orden) VALUES
    (1, 'Gratis',     'gratis',     'Publicacion basica sin costo',            0.00, 15, 3, 0, NULL,        1),
    (2, 'Basico',     'basico',     'Publicacion por 30 dias con 5 fotos',     5.00, 30, 5, 0, NULL,        2),
    (3, 'Destacado',  'destacado',  'Aparece primero en resultados por 30 dias',15.00,30, 8, 1, 'Destacado', 3),
    (4, 'Premium',    'premium',    'Maximo alcance por 60 dias con 15 fotos', 30.00, 60,15, 1, 'Premium',   4);


-- ============================================================
-- 05. anuncios
-- ============================================================
CREATE TABLE IF NOT EXISTS anuncios (
    id              BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    usuario_id      BIGINT UNSIGNED  NOT NULL,
    categoria_id    SMALLINT UNSIGNED NOT NULL,
    plan_id         TINYINT UNSIGNED NULL,
    titulo          VARCHAR(150)     NOT NULL,
    slug            VARCHAR(180)     NOT NULL,
    descripcion     TEXT             NOT NULL,
    precio          DECIMAL(12,2)    NULL,
    moneda          CHAR(3)          NOT NULL DEFAULT 'PEN',
    precio_negociable TINYINT(1)     NOT NULL DEFAULT 0,
    tipo_operacion  ENUM('venta','alquiler','servicio','empleo','donacion','otro')
                                     NOT NULL DEFAULT 'venta',
    estado          VARCHAR(40)      NOT NULL DEFAULT 'en_revision',
    requiere_pago   TINYINT(1)       NOT NULL DEFAULT 0,
    pago_id         BIGINT UNSIGNED  NULL,
    ciudad          VARCHAR(80)      NULL DEFAULT 'Puno',
    distrito        VARCHAR(80)      NULL,
    direccion       VARCHAR(255)     NULL,
    latitud         DECIMAL(10,8)    NULL,
    longitud        DECIMAL(11,8)    NULL,
    telefono        VARCHAR(20)      NULL,
    whatsapp        VARCHAR(20)      NULL,
    visitas         INT UNSIGNED     NOT NULL DEFAULT 0,
    destacado       TINYINT(1)       NOT NULL DEFAULT 0,
    destacado_hasta TIMESTAMP        NULL,
    expira_en       TIMESTAMP        NULL,
    publicado_en    TIMESTAMP        NULL,
    eliminado_en    TIMESTAMP        NULL,
    creado_en       TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en  TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_anuncios_slug (slug),
    KEY idx_anuncios_usuario     (usuario_id),
    KEY idx_anuncios_categoria   (categoria_id),
    KEY idx_anuncios_estado      (estado),
    KEY idx_anuncios_ciudad      (ciudad),
    KEY idx_anuncios_destacado   (destacado),
    KEY idx_anuncios_expira      (expira_en),
    KEY idx_anuncios_eliminado   (eliminado_en),
    KEY idx_anuncios_estado_cat  (estado, categoria_id),
    KEY idx_anuncios_creado      (creado_en),

    CONSTRAINT fk_anuncios_usuario   FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_anuncios_categoria FOREIGN KEY (categoria_id)
        REFERENCES categorias (id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_anuncios_plan      FOREIGN KEY (plan_id)
        REFERENCES planes_destacados (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 06. fotos_anuncio
-- ============================================================
CREATE TABLE IF NOT EXISTS fotos_anuncio (
    id          BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    anuncio_id  BIGINT UNSIGNED  NOT NULL,
    url         VARCHAR(500)     NOT NULL,
    url_thumb   VARCHAR(500)     NULL,
    nombre      VARCHAR(255)     NULL,
    tamanio_kb  INT UNSIGNED     NULL,
    es_principal TINYINT(1)      NOT NULL DEFAULT 0,
    orden       TINYINT UNSIGNED NOT NULL DEFAULT 0,
    creado_en   TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_fotos_anuncio (anuncio_id),

    CONSTRAINT fk_fotos_anuncio FOREIGN KEY (anuncio_id)
        REFERENCES anuncios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 07. favoritos
-- ============================================================
CREATE TABLE IF NOT EXISTS favoritos (
    id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    usuario_id BIGINT UNSIGNED NOT NULL,
    anuncio_id BIGINT UNSIGNED NOT NULL,
    creado_en  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_favoritos (usuario_id, anuncio_id),
    KEY idx_favoritos_anuncio (anuncio_id),

    CONSTRAINT fk_fav_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_fav_anuncio FOREIGN KEY (anuncio_id)
        REFERENCES anuncios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 08. reportes
-- ============================================================
CREATE TABLE IF NOT EXISTS reportes (
    id           BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    anuncio_id   BIGINT UNSIGNED  NOT NULL,
    usuario_id   BIGINT UNSIGNED  NULL,
    motivo       ENUM('spam','fraude','inapropiado','duplicado','otro') NOT NULL,
    descripcion  TEXT             NULL,
    estado       ENUM('pendiente','en_revision','resuelto','descartado') NOT NULL DEFAULT 'pendiente',
    resuelto_por BIGINT UNSIGNED  NULL,
    resuelto_en  TIMESTAMP        NULL,
    ip_address   VARCHAR(45)      NULL,
    creado_en    TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_reportes_anuncio (anuncio_id),
    KEY idx_reportes_usuario (usuario_id),
    KEY idx_reportes_estado  (estado),

    CONSTRAINT fk_rep_anuncio   FOREIGN KEY (anuncio_id)
        REFERENCES anuncios (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_rep_usuario   FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_rep_resuelto  FOREIGN KEY (resuelto_por)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 09. conversaciones
-- ============================================================
CREATE TABLE IF NOT EXISTS conversaciones (
    id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    anuncio_id   BIGINT UNSIGNED NOT NULL,
    emisor_id    BIGINT UNSIGNED NOT NULL,
    receptor_id  BIGINT UNSIGNED NOT NULL,
    archivada    TINYINT(1)      NOT NULL DEFAULT 0,
    creado_en    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_conversacion (anuncio_id, emisor_id, receptor_id),
    KEY idx_conv_emisor   (emisor_id),
    KEY idx_conv_receptor (receptor_id),

    CONSTRAINT fk_conv_anuncio  FOREIGN KEY (anuncio_id)
        REFERENCES anuncios (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_conv_emisor   FOREIGN KEY (emisor_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_conv_receptor FOREIGN KEY (receptor_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 10. mensajes
-- ============================================================
CREATE TABLE IF NOT EXISTS mensajes (
    id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    conversacion_id  BIGINT UNSIGNED NOT NULL,
    usuario_id       BIGINT UNSIGNED NOT NULL,
    contenido        TEXT            NOT NULL,
    leido            TINYINT(1)      NOT NULL DEFAULT 0,
    leido_en         TIMESTAMP       NULL,
    creado_en        TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_msg_conversacion (conversacion_id),
    KEY idx_msg_usuario      (usuario_id),
    KEY idx_msg_leido        (leido),

    CONSTRAINT fk_msg_conversacion FOREIGN KEY (conversacion_id)
        REFERENCES conversaciones (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_msg_usuario      FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 11. notificaciones
-- ============================================================
CREATE TABLE IF NOT EXISTS notificaciones (
    id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    usuario_id BIGINT UNSIGNED NOT NULL,
    tipo       VARCHAR(60)     NOT NULL,
    titulo     VARCHAR(150)    NOT NULL,
    mensaje    TEXT            NULL,
    url        VARCHAR(500)    NULL,
    leida      TINYINT(1)      NOT NULL DEFAULT 0,
    leida_en   TIMESTAMP       NULL,
    datos      JSON            NULL,
    creado_en  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_noti_usuario (usuario_id),
    KEY idx_noti_leida   (leida),
    KEY idx_noti_tipo    (tipo),

    CONSTRAINT fk_noti_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 12. permisos
-- ============================================================
CREATE TABLE IF NOT EXISTS permisos (
    id          SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    modulo      VARCHAR(60)       NOT NULL,
    accion      VARCHAR(60)       NOT NULL,
    slug        VARCHAR(120)      NOT NULL,
    descripcion VARCHAR(255)      NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uq_permisos_slug (slug),
    KEY idx_permisos_modulo (modulo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO permisos (modulo, accion, slug, descripcion) VALUES
    ('anuncios',   'ver',       'anuncios.ver',         'Ver todos los anuncios'),
    ('anuncios',   'crear',     'anuncios.crear',       'Crear anuncios'),
    ('anuncios',   'editar',    'anuncios.editar',      'Editar cualquier anuncio'),
    ('anuncios',   'eliminar',  'anuncios.eliminar',    'Eliminar anuncios'),
    ('anuncios',   'aprobar',   'anuncios.aprobar',     'Aprobar/rechazar anuncios'),
    ('anuncios',   'destacar',  'anuncios.destacar',    'Destacar anuncios'),
    ('usuarios',   'ver',       'usuarios.ver',         'Ver lista de usuarios'),
    ('usuarios',   'editar',    'usuarios.editar',      'Editar datos de usuario'),
    ('usuarios',   'bloquear',  'usuarios.bloquear',    'Bloquear/suspender usuarios'),
    ('usuarios',   'eliminar',  'usuarios.eliminar',    'Eliminar usuarios'),
    ('pagos',      'ver',       'pagos.ver',            'Ver pagos recibidos'),
    ('pagos',      'aprobar',   'pagos.aprobar',        'Aprobar comprobantes de pago'),
    ('pagos',      'rechazar',  'pagos.rechazar',       'Rechazar pagos falsos'),
    ('reportes',   'ver',       'reportes.ver',         'Ver reportes de abuso'),
    ('reportes',   'resolver',  'reportes.resolver',    'Resolver reportes'),
    ('categorias', 'gestionar', 'categorias.gestionar', 'Gestionar categorias'),
    ('banners',    'gestionar', 'banners.gestionar',    'Gestionar banners publicitarios'),
    ('stats',      'ver',       'stats.ver',            'Ver estadisticas del sistema'),
    ('config',     'editar',    'config.editar',        'Editar configuracion global');


-- ============================================================
-- 13. roles_permisos
-- ============================================================
CREATE TABLE IF NOT EXISTS roles_permisos (
    rol_id     TINYINT UNSIGNED  NOT NULL,
    permiso_id SMALLINT UNSIGNED NOT NULL,

    PRIMARY KEY (rol_id, permiso_id),
    INDEX idx_rp_permiso (permiso_id),

    CONSTRAINT fk_rp_rol     FOREIGN KEY (rol_id)
        REFERENCES roles (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_rp_permiso FOREIGN KEY (permiso_id)
        REFERENCES permisos (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Admin tiene todos los permisos
INSERT IGNORE INTO roles_permisos (rol_id, permiso_id)
    SELECT 1, id FROM permisos;

-- Moderador: anuncios, reportes, pagos y ver usuarios
INSERT IGNORE INTO roles_permisos (rol_id, permiso_id)
    SELECT 2, id FROM permisos
    WHERE modulo IN ('anuncios','reportes','pagos') OR slug = 'usuarios.ver';


-- ============================================================
-- 14. tokens_auth
-- ============================================================
CREATE TABLE IF NOT EXISTS tokens_auth (
    id           BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    usuario_id   BIGINT UNSIGNED  NOT NULL,
    token_hash   VARCHAR(255)     NOT NULL,
    tipo         ENUM('refresh','api_key') NOT NULL DEFAULT 'refresh',
    nombre       VARCHAR(100)     NULL,
    ip_creacion  VARCHAR(45)      NULL,
    user_agent   VARCHAR(500)     NULL,
    ultimo_uso   TIMESTAMP        NULL,
    expira_en    TIMESTAMP        NOT NULL,
    revocado     TINYINT(1)       NOT NULL DEFAULT 0,
    revocado_en  TIMESTAMP        NULL,
    creado_en    TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_tokens_usuario (usuario_id),
    KEY idx_tokens_hash    (token_hash(191)),
    KEY idx_tokens_expira  (expira_en, revocado),

    CONSTRAINT fk_tokens_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 15. verificaciones
-- ============================================================
CREATE TABLE IF NOT EXISTS verificaciones (
    id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    usuario_id   BIGINT UNSIGNED NOT NULL,
    tipo         ENUM('email_verificacion','password_reset','cambio_email','2fa_sms') NOT NULL,
    token        VARCHAR(100)    NOT NULL,
    nuevo_email  VARCHAR(191)    NULL,
    expira_en    TIMESTAMP       NOT NULL,
    usado        TINYINT(1)      NOT NULL DEFAULT 0,
    usado_en     TIMESTAMP       NULL,
    ip_solicitud VARCHAR(45)     NULL,
    creado_en    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_verif_token   (token),
    KEY idx_verif_usuario (usuario_id, tipo),
    KEY idx_verif_expira  (expira_en, usado),

    CONSTRAINT fk_verif_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 16. intentos_login
-- ============================================================
CREATE TABLE IF NOT EXISTS intentos_login (
    id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    email      VARCHAR(191)    NULL,
    ip_address VARCHAR(45)     NOT NULL,
    exitoso    TINYINT(1)      NOT NULL DEFAULT 0,
    user_agent VARCHAR(500)    NULL,
    creado_en  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_intentos_ip    (ip_address, creado_en),
    KEY idx_intentos_email (email, creado_en)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 17. metodos_pago
-- ============================================================
CREATE TABLE IF NOT EXISTS metodos_pago (
    id            TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre        VARCHAR(60)      NOT NULL,
    tipo          ENUM('billetera_digital','transferencia_bancaria','efectivo','otro') NOT NULL,
    numero        VARCHAR(20)      NULL,
    titular       VARCHAR(100)     NULL,
    instrucciones TEXT             NULL,
    logo_url      VARCHAR(500)     NULL,
    activo        TINYINT(1)       NOT NULL DEFAULT 1,
    orden         TINYINT UNSIGNED NOT NULL DEFAULT 0,

    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO metodos_pago (nombre, tipo, numero, titular, instrucciones, orden) VALUES
    ('Yape',      'billetera_digital',     '987654321',         'PunoClasificados SAC',
     'Envia el pago al numero indicado y sube la captura de pantalla.', 1),
    ('Plin',      'billetera_digital',     '987654321',         'PunoClasificados SAC',
     'Envia el pago y adjunta el comprobante.',                         2),
    ('BCP',       'transferencia_bancaria','191-123456789-0-12','PunoClasificados SAC',
     'Transfiere al numero de cuenta BCP indicado y sube el voucher.',  3),
    ('Interbank', 'transferencia_bancaria','200-123456789',     'PunoClasificados SAC',
     'Transfiere a la cuenta Interbank y adjunta el comprobante.',      4);


-- ============================================================
-- 18. pagos
-- ============================================================
CREATE TABLE IF NOT EXISTS pagos (
    id                 BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    usuario_id         BIGINT UNSIGNED  NOT NULL,
    anuncio_id         BIGINT UNSIGNED  NULL,
    plan_id            TINYINT UNSIGNED NULL,
    metodo_pago_id     TINYINT UNSIGNED NOT NULL,
    monto              DECIMAL(10,2)    NOT NULL,
    moneda             CHAR(3)          NOT NULL DEFAULT 'PEN',
    monto_descuento    DECIMAL(10,2)    NOT NULL DEFAULT 0.00,
    monto_final        DECIMAL(10,2)    NOT NULL,
    referencia_externa VARCHAR(100)     NULL,
    numero_operacion   VARCHAR(100)     NULL,
    estado             ENUM('pendiente','en_revision','aprobado','rechazado','reembolsado','cancelado')
                                        NOT NULL DEFAULT 'pendiente',
    concepto           VARCHAR(255)     NOT NULL,
    revisado_por       BIGINT UNSIGNED  NULL,
    revisado_en        TIMESTAMP        NULL,
    notas_admin        TEXT             NULL,
    creado_en          TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en     TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_pagos_usuario      (usuario_id),
    KEY idx_pagos_anuncio      (anuncio_id),
    KEY idx_pagos_estado       (estado),
    KEY idx_pagos_fecha        (creado_en),
    KEY idx_pagos_metodo       (metodo_pago_id),
    KEY idx_pagos_estado_fecha (estado, creado_en),

    CONSTRAINT fk_pagos_usuario  FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_pagos_anuncio  FOREIGN KEY (anuncio_id)
        REFERENCES anuncios (id) ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_pagos_plan     FOREIGN KEY (plan_id)
        REFERENCES planes_destacados (id) ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_pagos_metodo   FOREIGN KEY (metodo_pago_id)
        REFERENCES metodos_pago (id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_pagos_revisor  FOREIGN KEY (revisado_por)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 19. FK pago_id en anuncios (ahora que pagos existe)
-- ============================================================
ALTER TABLE anuncios
    ADD CONSTRAINT fk_anuncios_pago_id FOREIGN KEY (pago_id)
        REFERENCES pagos (id) ON UPDATE CASCADE ON DELETE SET NULL;


-- ============================================================
-- 20. comprobantes_pago
-- ============================================================
CREATE TABLE IF NOT EXISTS comprobantes_pago (
    id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    pago_id        BIGINT UNSIGNED NOT NULL,
    usuario_id     BIGINT UNSIGNED NOT NULL,
    url            VARCHAR(500)    NOT NULL,
    url_thumb      VARCHAR(500)    NULL,
    nombre_archivo VARCHAR(255)    NULL,
    tipo_archivo   VARCHAR(50)     NULL,
    tamanio_kb     INT UNSIGNED    NULL,
    es_valido      TINYINT(1)      NULL,
    creado_en      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_comp_pago    (pago_id),
    KEY idx_comp_usuario (usuario_id),

    CONSTRAINT fk_comp_pago    FOREIGN KEY (pago_id)
        REFERENCES pagos (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_comp_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 21. estados_anuncio
-- ============================================================
CREATE TABLE IF NOT EXISTS estados_anuncio (
    id              TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    codigo          VARCHAR(40)      NOT NULL,
    nombre          VARCHAR(80)      NOT NULL,
    descripcion     VARCHAR(255)     NULL,
    color_hex       VARCHAR(7)       NOT NULL DEFAULT '#6B7280',
    icono           VARCHAR(50)      NULL,
    visible_usuario TINYINT(1)       NOT NULL DEFAULT 1,
    orden           TINYINT UNSIGNED NOT NULL DEFAULT 0,

    PRIMARY KEY (id),
    UNIQUE KEY uq_estados_codigo (codigo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO estados_anuncio (codigo, nombre, descripcion, color_hex, icono, orden) VALUES
    ('en_revision',      'En revision',         'El anuncio esta siendo revisado.',              '#F59E0B', 'clock',         1),
    ('pendiente_pago',   'Pendiente de pago',   'Requiere pago para ser publicado.',             '#EF4444', 'credit-card',   2),
    ('pago_en_revision', 'Pago en revision',    'El comprobante de pago esta siendo verificado.','#8B5CF6', 'search',        3),
    ('pago_verificado',  'Pago verificado',     'El pago fue confirmado exitosamente.',          '#10B981', 'check-circle',  4),
    ('publicado',        'Publicado',           'El anuncio esta visible al publico.',           '#3B82F6', 'globe',         5),
    ('reservado',        'Reservado',           'El articulo/servicio esta reservado.',          '#F97316', 'bookmark',      6),
    ('ocupado',          'Ocupado / Alquilado', 'Cuarto o servicio actualmente ocupado.',        '#6366F1', 'lock',          7),
    ('finalizado',       'Finalizado',          'La venta o alquiler fue concretado.',           '#059669', 'flag',          8),
    ('rechazado',        'Rechazado',           'No cumple las normas de la plataforma.',        '#DC2626', 'x-circle',      9),
    ('eliminado',        'Eliminado',           'El anuncio fue eliminado.',                     '#374151', 'trash',        10),
    ('expirado',         'Expirado',            'El anuncio vencio su tiempo de publicacion.',   '#9CA3AF', 'calendar-x',   11),
    ('pausado',          'Pausado',             'El usuario pauso temporalmente el anuncio.',    '#D1D5DB', 'pause-circle', 12);


-- ============================================================
-- 22. historial_estados_anuncio
-- ============================================================
CREATE TABLE IF NOT EXISTS historial_estados_anuncio (
    id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    anuncio_id    BIGINT UNSIGNED NOT NULL,
    estado_codigo VARCHAR(40)     NOT NULL,
    estado_previo VARCHAR(40)     NULL,
    cambiado_por  BIGINT UNSIGNED NULL,
    tipo_actor    ENUM('usuario','admin','moderador','sistema') NOT NULL DEFAULT 'sistema',
    motivo        TEXT            NULL,
    pago_id       BIGINT UNSIGNED NULL,
    creado_en     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_hist_anuncio (anuncio_id),
    KEY idx_hist_actor   (cambiado_por),
    KEY idx_hist_fecha   (creado_en),

    CONSTRAINT fk_hist_anuncio FOREIGN KEY (anuncio_id)
        REFERENCES anuncios (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_hist_actor   FOREIGN KEY (cambiado_por)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_hist_pago    FOREIGN KEY (pago_id)
        REFERENCES pagos (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 23. correos_enviados
-- ============================================================
CREATE TABLE IF NOT EXISTS correos_enviados (
    id             BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    usuario_id     BIGINT UNSIGNED  NULL,
    destinatario   VARCHAR(191)     NOT NULL,
    asunto         VARCHAR(255)     NOT NULL,
    plantilla      VARCHAR(80)      NOT NULL,
    variables      LONGTEXT         NULL,
    proveedor      VARCHAR(50)      NULL,
    message_id     VARCHAR(255)     NULL,
    estado         ENUM('pendiente','enviado','fallido','rebotado') NOT NULL DEFAULT 'pendiente',
    intentos       TINYINT UNSIGNED NOT NULL DEFAULT 0,
    ultimo_intento TIMESTAMP        NULL,
    error_detalle  TEXT             NULL,
    abierto        TINYINT(1)       NOT NULL DEFAULT 0,
    abierto_en     TIMESTAMP        NULL,
    creado_en      TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_correos_usuario   (usuario_id),
    KEY idx_correos_estado    (estado),
    KEY idx_correos_plantilla (plantilla),
    KEY idx_correos_fecha     (creado_en),

    CONSTRAINT fk_correos_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 24. plantillas_correo
-- ============================================================
CREATE TABLE IF NOT EXISTS plantillas_correo (
    id             TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    codigo         VARCHAR(80)      NOT NULL,
    asunto         VARCHAR(255)     NOT NULL,
    cuerpo_html    TEXT             NOT NULL,
    cuerpo_txt     TEXT             NULL,
    activo         TINYINT(1)       NOT NULL DEFAULT 1,
    actualizado_en TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_plantillas_codigo (codigo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO plantillas_correo (codigo, asunto, cuerpo_html, cuerpo_txt) VALUES
    ('bienvenida',
     'Bienvenido a PunoClasificados, {{nombre}}!',
     '<h2>Hola {{nombre}},</h2><p>Tu cuenta fue creada exitosamente. Verifica tu correo para comenzar a publicar.</p>',
     'Hola {{nombre}}, tu cuenta fue creada. Verifica tu correo para publicar anuncios.'),
    ('verificacion_email',
     'Verifica tu correo en PunoClasificados',
     '<h2>Verifica tu cuenta</h2><p>Haz clic aqui para verificar tu correo:</p><p><a href="{{url}}">{{url}}</a></p><p>Este enlace expira en 24 horas.</p>',
     'Verifica tu cuenta en: {{url}} (expira en 24 horas)'),
    ('reset_password',
     'Recuperacion de contrasena - PunoClasificados',
     '<h2>Recupera tu contrasena</h2><p>Haz clic aqui para crear una nueva:</p><p><a href="{{url}}">{{url}}</a></p><p>Expira en 2 horas.</p>',
     'Recupera tu contrasena en: {{url}} (expira en 2 horas)'),
    ('anuncio_aprobado',
     'Tu anuncio fue aprobado - PunoClasificados',
     '<h2>Tu anuncio esta publicado!</h2><p>El anuncio <strong>{{titulo}}</strong> ya es visible en PunoClasificados.</p><p><a href="{{url}}">Ver mi anuncio</a></p>',
     'Tu anuncio "{{titulo}}" fue aprobado. Velo en: {{url}}'),
    ('anuncio_rechazado',
     'Tu anuncio fue rechazado - PunoClasificados',
     '<h2>Anuncio rechazado</h2><p>El anuncio <strong>{{titulo}}</strong> fue rechazado. Motivo:</p><blockquote>{{motivo}}</blockquote><p>Puedes editarlo y reenviarlo.</p>',
     'Tu anuncio "{{titulo}}" fue rechazado. Motivo: {{motivo}}'),
    ('pago_aprobado',
     'Pago confirmado - PunoClasificados',
     '<h2>Pago confirmado!</h2><p>Recibimos tu pago de <strong>S/ {{monto}}</strong> por <em>{{concepto}}</em>.</p><p>Tu anuncio estara activo en los proximos minutos.</p>',
     'Pago de S/ {{monto}} confirmado por {{concepto}}.'),
    ('pago_rechazado',
     'Comprobante de pago rechazado - PunoClasificados',
     '<h2>Comprobante rechazado</h2><p>El comprobante para <em>{{concepto}}</em> no pudo verificarse.</p><p>Motivo: {{motivo}}</p><p>Por favor sube un comprobante valido.</p>',
     'Tu comprobante fue rechazado. Motivo: {{motivo}}'),
    ('anuncio_por_vencer',
     'Tu anuncio esta por vencer - PunoClasificados',
     '<h2>Tu anuncio vence pronto</h2><p>El anuncio <strong>{{titulo}}</strong> vencera en <strong>{{dias}} dias</strong>.</p><p><a href="{{url_renovar}}">Renovar ahora</a></p>',
     'Tu anuncio "{{titulo}}" vence en {{dias}} dias. Renovalo en: {{url_renovar}}');


-- ============================================================
-- 25. banners
-- ============================================================
CREATE TABLE IF NOT EXISTS banners (
    id          INT UNSIGNED     NOT NULL AUTO_INCREMENT,
    titulo      VARCHAR(150)     NOT NULL,
    imagen_url  VARCHAR(500)     NOT NULL,
    url_destino VARCHAR(500)     NULL,
    posicion    ENUM('header','sidebar','footer','listado','detalle') NOT NULL DEFAULT 'header',
    activo      TINYINT(1)       NOT NULL DEFAULT 1,
    orden       TINYINT UNSIGNED NOT NULL DEFAULT 0,
    impresiones INT UNSIGNED     NOT NULL DEFAULT 0,
    clicks      INT UNSIGNED     NOT NULL DEFAULT 0,
    inicio_en   TIMESTAMP        NULL,
    fin_en      TIMESTAMP        NULL,
    creado_en   TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_banners_posicion (posicion, activo),
    KEY idx_banners_fechas   (inicio_en, fin_en)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 26. logs_admin
-- ============================================================
CREATE TABLE IF NOT EXISTS logs_admin (
    id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    usuario_id   BIGINT UNSIGNED NOT NULL,
    accion       VARCHAR(100)    NOT NULL,
    modulo       VARCHAR(60)     NOT NULL,
    entidad_tipo VARCHAR(60)     NULL,
    entidad_id   BIGINT UNSIGNED NULL,
    descripcion  TEXT            NULL,
    datos_previos LONGTEXT       NULL,
    datos_nuevos  LONGTEXT       NULL,
    ip_address   VARCHAR(45)     NULL,
    user_agent   VARCHAR(500)    NULL,
    creado_en    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_logs_usuario (usuario_id),
    KEY idx_logs_modulo  (modulo),
    KEY idx_logs_entidad (entidad_tipo, entidad_id),
    KEY idx_logs_fecha   (creado_en),

    CONSTRAINT fk_logs_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 27. logs_sistema
-- ============================================================
CREATE TABLE IF NOT EXISTS logs_sistema (
    id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nivel      ENUM('debug','info','warning','error','critical') NOT NULL DEFAULT 'info',
    canal      VARCHAR(60)     NOT NULL,
    mensaje    TEXT            NOT NULL,
    contexto   LONGTEXT        NULL,
    ip_address VARCHAR(45)     NULL,
    creado_en  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_logs_sys_nivel (nivel),
    KEY idx_logs_sys_canal (canal),
    KEY idx_logs_sys_fecha (creado_en)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 28. codigos_descuento
-- ============================================================
CREATE TABLE IF NOT EXISTS codigos_descuento (
    id             INT UNSIGNED      NOT NULL AUTO_INCREMENT,
    codigo         VARCHAR(30)       NOT NULL,
    descripcion    VARCHAR(255)      NULL,
    tipo_descuento ENUM('porcentaje','monto_fijo') NOT NULL DEFAULT 'porcentaje',
    valor          DECIMAL(8,2)      NOT NULL,
    plan_id        TINYINT UNSIGNED  NULL,
    uso_maximo     SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    uso_actual     SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    activo         TINYINT(1)        NOT NULL DEFAULT 1,
    inicio_en      TIMESTAMP         NULL,
    fin_en         TIMESTAMP         NULL,
    creado_en      TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_codigos_codigo (codigo),
    KEY idx_codigos_plan (plan_id),

    CONSTRAINT fk_codigos_plan FOREIGN KEY (plan_id)
        REFERENCES planes_destacados (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 29. resenas_usuarios
--     CHECK no soportado en MariaDB 10.4 correctamente,
--     se usa TRIGGER en su lugar
-- ============================================================
CREATE TABLE IF NOT EXISTS resenas_usuarios (
    id           BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    anuncio_id   BIGINT UNSIGNED  NOT NULL,
    evaluador_id BIGINT UNSIGNED  NOT NULL,
    evaluado_id  BIGINT UNSIGNED  NOT NULL,
    puntuacion   TINYINT UNSIGNED NOT NULL DEFAULT 5,
    comentario   TEXT             NULL,
    tipo         ENUM('comprador','vendedor','arrendatario','arrendador') NOT NULL,
    activo       TINYINT(1)       NOT NULL DEFAULT 1,
    creado_en    TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_resena (anuncio_id, evaluador_id, evaluado_id),
    KEY idx_resenas_evaluado (evaluado_id),
    KEY idx_resenas_anuncio  (anuncio_id),

    CONSTRAINT fk_resenas_anuncio   FOREIGN KEY (anuncio_id)
        REFERENCES anuncios (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_resenas_evaluador FOREIGN KEY (evaluador_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_resenas_evaluado  FOREIGN KEY (evaluado_id)
        REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TRIGGER IF EXISTS trg_resena_insert;
DROP TRIGGER IF EXISTS trg_resena_update;

DELIMITER $$
CREATE TRIGGER trg_resena_insert
BEFORE INSERT ON resenas_usuarios
FOR EACH ROW
BEGIN
    IF NEW.puntuacion < 1 OR NEW.puntuacion > 5 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'La puntuacion debe estar entre 1 y 5';
    END IF;
END$$

CREATE TRIGGER trg_resena_update
BEFORE UPDATE ON resenas_usuarios
FOR EACH ROW
BEGIN
    IF NEW.puntuacion < 1 OR NEW.puntuacion > 5 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'La puntuacion debe estar entre 1 y 5';
    END IF;
END$$
DELIMITER ;


-- ============================================================
-- 30. VISTAS
-- ============================================================

CREATE OR REPLACE VIEW v_pagos_pendientes AS
SELECT
    p.id              AS pago_id,
    p.monto_final,
    p.moneda,
    p.concepto,
    p.referencia_externa,
    p.estado,
    p.creado_en,
    u.nombre          AS usuario_nombre,
    u.apellido        AS usuario_apellido,
    u.email           AS usuario_email,
    u.telefono        AS usuario_telefono,
    mp.nombre         AS metodo_pago,
    a.titulo          AS anuncio_titulo,
    a.id              AS anuncio_id,
    (SELECT cp.url FROM comprobantes_pago cp
     WHERE cp.pago_id = p.id
     ORDER BY cp.creado_en DESC LIMIT 1) AS comprobante_url
FROM pagos p
INNER JOIN usuarios     u  ON p.usuario_id     = u.id
INNER JOIN metodos_pago mp ON p.metodo_pago_id = mp.id
LEFT  JOIN anuncios     a  ON p.anuncio_id     = a.id
WHERE p.estado IN ('pendiente','en_revision')
ORDER BY p.creado_en ASC;


CREATE OR REPLACE VIEW v_dashboard_admin AS
SELECT
    (SELECT COUNT(*) FROM usuarios
     WHERE eliminado_en IS NULL AND activo = 1)                           AS usuarios_activos,
    (SELECT COUNT(*) FROM usuarios
     WHERE DATE(creado_en) = CURDATE())                                   AS usuarios_hoy,
    (SELECT COUNT(*) FROM usuarios
     WHERE email_verified = 0 AND eliminado_en IS NULL)                   AS usuarios_sin_verificar,
    (SELECT COUNT(*) FROM anuncios
     WHERE estado = 'publicado' AND eliminado_en IS NULL)                 AS anuncios_activos,
    (SELECT COUNT(*) FROM anuncios
     WHERE estado = 'en_revision' AND eliminado_en IS NULL)               AS anuncios_revision,
    (SELECT COUNT(*) FROM anuncios
     WHERE DATE(creado_en) = CURDATE())                                   AS anuncios_hoy,
    (SELECT COUNT(*) FROM pagos WHERE estado = 'pendiente')               AS pagos_pendientes,
    (SELECT COUNT(*) FROM pagos WHERE estado = 'en_revision')             AS pagos_en_revision,
    (SELECT COALESCE(SUM(monto_final),0) FROM pagos
     WHERE estado = 'aprobado' AND DATE(creado_en) = CURDATE())           AS ingresos_hoy_pen,
    (SELECT COALESCE(SUM(monto_final),0) FROM pagos
     WHERE estado = 'aprobado'
       AND MONTH(creado_en) = MONTH(NOW())
       AND YEAR(creado_en)  = YEAR(NOW()))                                AS ingresos_mes_pen,
    (SELECT COALESCE(SUM(monto_final),0) FROM pagos
     WHERE estado = 'aprobado')                                           AS ingresos_total_pen,
    (SELECT COUNT(*) FROM reportes WHERE estado = 'pendiente')            AS reportes_pendientes,
    (SELECT COUNT(*) FROM correos_enviados
     WHERE estado = 'fallido' AND DATE(creado_en) = CURDATE())            AS correos_fallidos_hoy;


CREATE OR REPLACE VIEW v_panel_usuario AS
SELECT
    u.id             AS usuario_id,
    u.nombre,
    u.apellido,
    u.email,
    u.email_verified,
    u.avatar_url,
    u.telefono,
    u.whatsapp,
    u.ciudad,
    u.reputacion,
    u.creado_en      AS miembro_desde,
    (SELECT COUNT(*) FROM anuncios a
     WHERE a.usuario_id = u.id AND a.eliminado_en IS NULL)                          AS total_anuncios,
    (SELECT COUNT(*) FROM anuncios a
     WHERE a.usuario_id = u.id AND a.estado = 'publicado' AND a.eliminado_en IS NULL) AS anuncios_activos,
    (SELECT COUNT(*) FROM pagos p
     WHERE p.usuario_id = u.id AND p.estado = 'aprobado')                           AS total_pagos_aprobados,
    (SELECT COALESCE(SUM(p.monto_final),0) FROM pagos p
     WHERE p.usuario_id = u.id AND p.estado = 'aprobado')                           AS total_gastado_pen,
    (SELECT COUNT(*) FROM mensajes m
     INNER JOIN conversaciones cv ON m.conversacion_id = cv.id
     WHERE cv.receptor_id = u.id AND m.leido = 0)                                   AS mensajes_no_leidos,
    (SELECT COUNT(*) FROM notificaciones n
     WHERE n.usuario_id = u.id AND n.leida = 0)                                     AS notificaciones_no_leidas,
    (SELECT ROUND(AVG(r.puntuacion),1) FROM resenas_usuarios r
     WHERE r.evaluado_id = u.id AND r.activo = 1)                                   AS puntuacion_promedio,
    (SELECT COUNT(*) FROM resenas_usuarios r
     WHERE r.evaluado_id = u.id AND r.activo = 1)                                   AS total_resenas
FROM usuarios u
WHERE u.eliminado_en IS NULL;


-- ============================================================
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- VERIFICACION FINAL
-- ============================================================
SELECT
    TABLE_NAME    AS tabla,
    TABLE_ROWS    AS filas_aprox,
    ENGINE        AS motor
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'puno2'
ORDER BY TABLE_NAME;
