# Frontend - Gestión de Productos y Categorías

Aplicación frontend desarrollada con **Vue 3 (Composition API)** para consumir la API REST de gestión de productos y categorías. Incluye manejo de estados (loading/success/error), validaciones de formularios, notificaciones toast e interceptor global de errores.

## 🛠 Stack Tecnológico

- **Framework:** Vue 3 (Composition API) + Vite
- **State Management:** Pinia
- **Ruteo:** Vue Router
- **Estilos:** Tailwind CSS v4
- **HTTP:** Axios (con interceptor global de errores)

## 📋 Requisitos Previos

- Node.js >= 18
- npm
- El backend (`laravel-api`) corriendo en `http://127.0.0.1:8000`

## 🚀 Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd vue-frontend

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

## 🌐 URLs Base

| Recurso | URL |
|---|---|
| Aplicación | `http://localhost:5173` |
| API consumida | `http://127.0.0.1:8000/api` |

> La URL base de la API se configura en `src/services/api.js`.

## 🖥 Vistas

1. **Dashboard** (`/`) — métricas: total de productos, categorías, stock y valor de inventario.
2. **Listado de Productos** (`/products`) — tabla con edición y eliminación (con confirmación).
3. **Formulario de Producto** (`/products/create`, `/products/:id/edit`) — crear y editar con validaciones.
4. **Listado de Categorías** (`/categories`) — creación y listado con conteo de productos.

## ⚠️ Manejo de Estados y Errores

- **Loading:** spinner visual (`AppSpinner`) mientras se resuelven las peticiones.
- **Éxito:** toasts verdes con el mensaje devuelto por la API.
- **Error:** toasts rojos con mensajes informativos.
- **Interceptor global de Axios** (`src/services/api.js`): captura errores de red, respuestas 4xx y 5xx, y los notifica automáticamente vía toast.
- **Validaciones frontend** (`src/utils/validators.js`): se ejecutan antes de enviar los formularios (nombre requerido, precio numérico > 0, stock >= 0, categoría requerida) y muestran mensajes bajo cada campo.

## 🏗 Estructura del Proyecto

```
src/
├─ components/
│  └─ ui/            # AppToast, AppSpinner (componentes reutilizables)
├─ views/            # Dashboard, ProductList, ProductForm, CategoryList
├─ stores/           # Pinia: productStore, categoryStore, toastStore
├─ router/           # Definición de rutas
├─ services/         # api.js (Axios + interceptor), productService, categoryService
└─ utils/            # validators.js (validación de formularios)
```

## 🔄 Flujo de Datos

```
Vista → Store (Pinia: estados loading/error) → Service → api.js (Axios + interceptor) → API Laravel
```