# Gestor de Tareas

Aplicación web para la gestión de tareas desarrollada con **JavaScript y Vite**.

El proyecto puede ejecutarse de dos formas:

1. **Modo desarrollo con Vite**
2. **Modo producción con Docker y Nginx**

---

## Requisitos

### Para ejecutar con Vite

Se requiere:

* Git
* Node.js
* npm

### Para ejecutar con Docker

Se requiere:

* Git
* Docker Desktop

Docker incluye dentro de la imagen todo lo necesario para construir y servir la aplicación, por lo que no es necesario instalar Node.js ni Nginx directamente en el equipo.

---

# 1. Clonar el proyecto

Abrir una terminal y ejecutar:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta del proyecto:

```bash
cd 05-todo-app
```

---

# 2. Ejecutar en modo desarrollo con Vite

Este método está recomendado para desarrollar y realizar cambios en el código.

### Instalar dependencias

```bash
npm install
```

### Iniciar el servidor de desarrollo

```bash
npm run dev
```

Vite iniciará la aplicación y mostrará una dirección similar a:

```text
http://localhost:5173/
```

Abrir esa dirección en el navegador.

### Detener el servidor

En la terminal:

```text
Ctrl + C
```

---

# 3. Ejecutar con Docker

Este método utiliza Docker para construir y ejecutar la aplicación mediante Nginx.

### Construir la imagen

Desde la carpeta raíz del proyecto ejecutar:

```bash
docker build -t js-vite-gestor-de-tareas .
```

Este proceso:

1. Instala las dependencias mediante Node.js.
2. Ejecuta el proceso de compilación de Vite.
3. Genera la carpeta `dist`.
4. Copia los archivos compilados a Nginx.
5. Crea la imagen Docker de la aplicación.

### Ejecutar el contenedor

```bash
docker run -p 5173:80 js-vite-gestor-de-tareas
```

La aplicación estará disponible en:

```text
http://localhost:5173/
```

Abrir la dirección en el navegador.

### Detener el contenedor

En la terminal donde está ejecutándose:

```text
Ctrl + C
```

---

# 4. Actualizar la aplicación con Docker

Después de realizar cambios en el código, actualizar el repositorio local:

```bash
git pull
```

Reconstruir la imagen:

```bash
docker build -t js-vite-gestor-de-tareas .
```

Ejecutar nuevamente el contenedor:

```bash
docker run -p 5173:80 js-vite-gestor-de-tareas
```

---

# 5. Estructura de ejecución

## Desarrollo

```text
Código fuente
     ↓
npm install
     ↓
npm run dev
     ↓
Vite
     ↓
http://localhost:5173/
```

## Docker

```text
Código fuente
     ↓
docker build
     ↓
Node.js + Vite
     ↓
dist/
     ↓
Nginx
     ↓
http://localhost:5173/
```

---

# Tecnologías

* JavaScript
* Vite
* Node.js
* Docker
* Nginx

---

# Comandos principales

### Vite

```bash
npm install
npm run dev
```

### Docker

```bash
docker build -t js-vite-gestor-de-tareas .
docker run -p 5173:80 js-vite-gestor-de-tareas
```
