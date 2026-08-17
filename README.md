# Gestión Comercial — Plataforma de Gestión Comercial (ERP)

Sistema web de gestión comercial que centraliza **punto de venta, inventario, clientes, empleados y reportes** para operar de forma más eficiente y tomar decisiones con información confiable. Es el incremento del **Sprint 1** del proyecto de la asignatura **Introducción a la Ingeniería de Software** (metodología Scrum).

**Stack:** .NET 9 (ASP.NET Core) · React 19 + Vite · PostgreSQL (Supabase) · MongoDB · JWT · Docker

---

## Módulos

| Módulo | Estado | Descripción |
|--------|--------|-------------|
| **Punto de Venta** | En construcción | Registro de ventas, cálculo de totales y comprobantes |
| **Inventario** | ✅ Funcional (Sprint 1) | Productos/equipos, categorías, empleados, existencias, entradas y movimientos |
| **Clientes y Fidelización** | En construcción | Clientes, historial de compras y puntos |
| **Empleados y Permisos** | En construcción | Cuentas, roles y control de jornada |
| **Reportes y Análisis** | En construcción | Ventas del día, más vendidos, horas pico y ganancias |
| **Seguridad** | ✅ Funcional (Sprint 1) | Login/Logout JWT, roles y auditoría |

> La documentación Scrum (roles, product backlog, sprint planning, daily, impedimentos, review, retrospective y reflexiones) está en [`docs/scrum/`](docs/scrum/README.md).

---

## Arquitectura

```
┌──────────────────────────────────┐
│       API (Controllers, JWT)     │  ← Capa de presentación
├──────────────────────────────────┤
│     Application (CQRS + MediatR) │  ← Casos de uso, DTOs, validación
├──────────────────────────────────┤
│ Infrastructure (EF Core + Mongo) │  ← Persistencia y servicios externos
├──────────────────────────────────┤
│        Domain (Entidades)        │  ← Reglas de negocio e interfaces
└──────────────────────────────────┘
```

```
├─ src/
│  ├─ API/             # Controllers, Middleware, Program.cs, appsettings
│  ├─ Application/     # Commands, Queries, Handlers, DTOs, Behaviors
│  ├─ Domain/          # Entidades, Value Objects, Excepciones, Interfaces
│  └─ Infrastructure/  # ApplicationDbContext, Repositorios, MongoAuditLogService
├─ frontend/
│  └─ src/
│     ├─ api/          # Axios + servicios por recurso
│     ├─ components/   # Sidebar, Layout, ProtectedRoute
│     ├─ context/      # AuthContext
│     └─ pages/        # Login, Dashboard y CRUDs de inventario
├─ tests/              # xUnit (xUnit + Moq)
└─ docs/scrum/         # Documentación Scrum del Sprint 1
```

---

## Requisitos

- [.NET SDK 9.0](https://dotnet.microsoft.com/download/dotnet/9.0)
- Node.js 18+
- PostgreSQL (local Docker o **Supabase**) y MongoDB (opcional, `localhost:27017`)

---

## Ejecución local

### 1. Backend (API)

```bash
cd src/API
dotnet run
```

- Swagger: <http://localhost:5036/swagger>
- La API crea el esquema de base de datos automáticamente (`EnsureCreated`) si la base de datos no existe.

### 2. Frontend

```bash
cd frontend
npm install   # solo la primera vez
npm run dev
```

- Aplicación: <http://localhost:5173>

### 3. Ingreso

| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| `admin` | `admin123` | Admin |
| `user` | `user123` | User |

Los usuarios se crean automáticamente al levantar la API por primera vez (hash BCrypt). Contraseñas hash en `Users.PasswordHash`.

---

## Base de datos (PostgreSQL / Supabase)

### Conexión

Configura `ConnectionStrings:DefaultConnection` en `src/API/appsettings.json` (o variables de entorno):

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=<HOST>.supabase.co;Database=inventario;Username=postgres;Password=<PASSWORD>;SSL Mode=Require;Trust Server Certificate=true",
    "MongoDb": "mongodb://localhost:27017"
  }
}
```

> ⚠️ **Importante:** no subas contraseñas reales al repositorio. Usa variables de entorno (`ConnectionStrings__DefaultConnection=...`) o archivos `appsettings.*.local.json` (ignorados por git). La base de datos usada en el Sprint es **`inventario`** (Supabase).

### Scripts SQL (esquema generado)

No es obligatorio ejecutar SQL: la API genera el esquema automáticamente sobre una base de datos vacía. El script siguiente es la referencia exacta del esquema (`inventario`), extraída de la base de datos en producción:

```sql
-- =============================================================
-- Esquema de base de datos: Gestión Comercial (Inventario)
-- Generado por Entity Framework Core (EnsureCreated)
-- =============================================================

CREATE TABLE "Categories" (
    "Id"          uuid NOT NULL,
    "Name"        varchar(100) NOT NULL,
    "Description" varchar(500) NOT NULL,
    "CreatedAt"   timestamp with time zone NOT NULL,
    "UpdatedAt"   timestamp with time zone NULL,
    CONSTRAINT "PK_Categories" PRIMARY KEY ("Id")
);

CREATE TABLE "Employees" (
    "Id"        uuid NOT NULL,
    "FullName"  varchar(200) NOT NULL,
    "Department" varchar(100) NOT NULL,
    "Sede"      varchar(100) NOT NULL,
    "Position"  varchar(100) NOT NULL,
    "IsActive"  boolean NOT NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    "UpdatedAt" timestamp with time zone NULL,
    CONSTRAINT "PK_Employees" PRIMARY KEY ("Id")
);

CREATE TABLE "Products" (
    "Id"                   uuid NOT NULL,
    "Name"                 varchar(200) NOT NULL,
    "Description"          varchar(2000) NOT NULL,
    "SKU"                  varchar(50) NOT NULL,
    "Model"                varchar(200) NOT NULL,
    "CategoryId"           uuid NOT NULL,
    "EmployeeId"           uuid NULL,
    "AssetNumber"          text NULL,
    "Department"           text NOT NULL,
    "PhysicalLocation"     text NOT NULL,
    "OperatingSystem"      text NOT NULL,
    "HardwareConfiguration" text NOT NULL,
    "Status"               text NOT NULL,
    "AcquisitionDate"      timestamp with time zone NULL,
    "Observations"         text NOT NULL,
    "MaintenanceDate"      timestamp with time zone NULL,
    "IsActive"             boolean NOT NULL,
    "CreatedAt"            timestamp with time zone NOT NULL,
    "UpdatedAt"            timestamp with time zone NULL,
    CONSTRAINT "PK_Products" PRIMARY KEY ("Id")
);

CREATE TABLE "Inventories" (
    "Id"             uuid NOT NULL,
    "ProductId"      uuid NOT NULL,
    "QuantityOnHand" integer NOT NULL,
    "MinimumStock"   integer NOT NULL,
    "Location"       varchar(200) NOT NULL,
    "LastUpdated"    timestamp with time zone NOT NULL,
    CONSTRAINT "PK_Inventories" PRIMARY KEY ("Id")
);

CREATE TABLE "StockMovements" (
    "Id"        uuid NOT NULL,
    "ProductId" uuid NOT NULL,
    "Type"      varchar(10) NOT NULL,
    "Quantity"  integer NOT NULL,
    "Reference" varchar(200) NOT NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    CONSTRAINT "PK_StockMovements" PRIMARY KEY ("Id")
);

CREATE TABLE "Users" (
    "Id"           uuid NOT NULL,
    "Username"     varchar(50) NOT NULL,
    "PasswordHash" text NOT NULL,
    "Email"        varchar(200) NOT NULL,
    "Role"         varchar(20) NOT NULL,
    "IsActive"     boolean NOT NULL,
    "CreatedAt"    timestamp with time zone NOT NULL,
    "UpdatedAt"    timestamp with time zone NULL,
    CONSTRAINT "PK_Users" PRIMARY KEY ("Id")
);

-- Índices únicos
CREATE UNIQUE INDEX "IX_Products_SKU"         ON "Products" ("SKU");
CREATE UNIQUE INDEX "IX_Inventories_ProductId" ON "Inventories" ("ProductId");
CREATE UNIQUE INDEX "IX_Users_Username"        ON "Users" ("Username");

-- Relaciones
ALTER TABLE "Products"
    ADD CONSTRAINT "FK_Products_Categories_CategoryId"
    FOREIGN KEY ("CategoryId") REFERENCES "Categories" ("Id") ON DELETE RESTRICT;

ALTER TABLE "Products"
    ADD CONSTRAINT "FK_Products_Employees_EmployeeId"
    FOREIGN KEY ("EmployeeId") REFERENCES "Employees" ("Id") ON DELETE SET NULL;

ALTER TABLE "Inventories"
    ADD CONSTRAINT "FK_Inventories_Products_ProductId"
    FOREIGN KEY ("ProductId") REFERENCES "Products" ("Id") ON DELETE CASCADE;

ALTER TABLE "StockMovements"
    ADD CONSTRAINT "FK_StockMovements_Products_ProductId"
    FOREIGN KEY ("ProductId") REFERENCES "Products" ("Id") ON DELETE NO ACTION;
```

---

## Endpoints principales

| Método | Ruta | Auth |
|--------|------|------|
| `POST` | `/api/v1/auth/login` | No |
| `POST` | `/api/v1/auth/register` | No |
| `GET` | `/api/v1/auth/me` | JWT |
| `PUT` | `/api/v1/auth/change-password` | JWT |
| `GET/POST` | `/api/v1/categories` | GET: No / POST: Admin |
| `GET/POST` | `/api/v1/products` | GET: No / POST: Admin |
| `GET` | `/api/v1/products/low-stock` | JWT |
| `GET/POST` | `/api/v1/employees` | GET: No / POST: Admin |
| `GET` | `/api/v1/inventory/{productId}` | No |
| `POST` | `/api/v1/inventory/adjust` | JWT |
| `GET` | `/api/v1/inventory/movements/{productId}` | No |

Detalle completo y modelos en Swagger: <http://localhost:5036/swagger>.

---

## Pruebas

```bash
dotnet test tests/InventoryManagement.Tests
```

Pruebas unitarias (xUnit + Moq) sobre la capa de dominio y aplicación (entidades, value objects y comandos).

---

## Docker

```bash
docker-compose up -d
```

Levanta PostgreSQL, MongoDB y la API. Para ambiente local con PostgreSQL propio:

```bash
docker-compose -f docker-compose.local.yml up -d
```

---

## Documentación del proyecto (Scrum)

- [Índice de documentación Scrum](docs/scrum/README.md)
- **Product Goal:** [`docs/scrum/02-product-goal.md`](docs/scrum/02-product-goal.md)
- **Product Backlog (28 historias):** [`docs/scrum/03-product-backlog.md`](docs/scrum/03-product-backlog.md)
- **Sprint Planning / Backlog:** [`docs/scrum/04-sprint-planning.md`](docs/scrum/04-sprint-planning.md)
- **Daily Scrum:** [`docs/scrum/05-daily-scrum.md`](docs/scrum/05-daily-scrum.md)
- **Impedimentos:** [`docs/scrum/06-impedimentos.md`](docs/scrum/06-impedimentos.md)
- **Sprint Review:** [`docs/scrum/07-sprint-review.md`](docs/scrum/07-sprint-review.md)
- **Retrospective:** [`docs/scrum/08-retrospective.md`](docs/scrum/08-retrospective.md)
- **Reflexiones individuales:** [`docs/scrum/09-reflexiones.md`](docs/scrum/09-reflexiones.md)