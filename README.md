# 🍿 Cinema UVEG

Aplicación web desarrollada en **Angular 22** para explorar las películas mejor valoradas y sus detalles técnicos, consumiendo la API REST de [The Movie Database (TMDB)](https://developer.themoviedb.org/docs).

Este proyecto es parte del **Reto 5: Integración de APIs con Angular** del módulo _Programación Web Multiplataforma_ de la Universidad Virtual del Estado de Guanajuato (UVEG).

## 🚀 Demo en Vivo

Puedes visualizar la aplicación desplegada en Vercel aquí: **[Vercel](https://cinema-uveg-mu.vercel.app/movies)**

## 🛠️ Tecnologías Utilizadas

- **Framework:** Angular 22
- **Lenguaje:** TypeScript
- **Arquitectura:** Standalone Components (sin NgModules)
- **Reactividad:** Signals y Control Flow Nativo (`@if`, `@for`)
- **Red:** `HttpClient` con la API Fetch nativa.
- **Estilos:** CSS3 (Diseño Responsivo)

## ✨ Características

- **Listado de Películas:** Muestra un grid con las películas _Top Rated_ consumidas directamente desde TMDB.
- **Detalles Dinámicos:** Al hacer clic en una película, el sistema de enrutamiento dinámico carga la ficha técnica completa (sinopsis, fecha de lanzamiento, valoración).
- **Manejo de Estado Moderno:** Uso de `signal()` para la gestión del estado reactivo de la interfaz de usuario.
- **Seguridad en Peticiones:** Implementación de _Headers_ HTTP (`Authorization: Bearer`) para la conexión segura con la API.

## ⚙️ Instalación y Ejecución Local

Sigue estos pasos para correr el proyecto en tu máquina local:

### 1. Clonar el repositorio

```bash
git clone https://github.com/quserforgitp/cinema-uveg
cd cinema-uveg
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Para que la aplicación funcione, necesitas un **API Read Access Token** (Bearer) de TMDB.

1. Crea un archivo llamado `environment.ts` dentro de la ruta `src/environments/` (solamente si no existen).
2. Agrega el siguiente código:

```typescript
export const environment = {
  production: false,
  apiKey: 'TU_BEARER_TOKEN_AQUI',
};
```

_Nota: Por seguridad, se recomienda configurar las restricciones de dominio (HTTP Referrer) en el panel de TMDB para proteger tu llave cuando se despliegue a producción._

### 4. Levantar el servidor de desarrollo

```bash
ng serve -o
```

La aplicación se abrirá automáticamente en `http://localhost:4200/`.

## 👨‍💻 Autor

- **Helios Barrera Hernández**
- Matrícula: 24004923
- Universidad Virtual del Estado de Guanajuato (UVEG)
