# 📚 Ink & Echo

**Ink & Echo** es una aplicación web que mezcla lectura, escritura y música en un solo espacio.
La idea es que cada historia tenga una *vibe*: un libro, una emoción y una canción.

---

## ✨ Features

* 📖 Explorar libros con reseñas y géneros
* 🎧 Playlists según el mood de lectura
* ✍️ Espacio de escritura con borradores y publicaciones
* 👤 Perfil de usuario con libros guardados
* ❤️ Sistema de likes (en desarrollo)

---

## 🖼️ Preview

## 🏠 Home
![Home](./screenshots/captura-home.png)

## 🎵 Playlist
![Library](./screenshots/captura-playlist.png)

## 👤 Profile
![Profile](./screenshots/captura-profile.png)

## 🛠️ Tecnologías usadas

### Frontend

* React
* React Router
* CSS personalizado

### Backend

* Node.js
* Express
* CORS

---

## 🚀 Cómo ejecutar el proyecto

### 1. Clonar repositorio

```bash
git clone https://github.com/tu-usuario/ink-and-echo.git
```

---

### 2. Frontend

```bash
cd ink-and-echo
npm install
npm run dev
```

---

### 3. Backend

```bash
cd backend
npm install
node server.js
```

---

## 🌐 Puertos

* Frontend → http://localhost:5173
* Backend → http://localhost:3001

---

## 🔌 API Endpoints

### GET libros

```http
GET /books
```

Devuelve la lista de libros con información como:

* título
* autor
* género
* canción asociada
* imagen

---

## 🧠 Idea del proyecto

Ink & Echo nace como una forma de conectar:

> 📖 lo que lees
> 🎧 lo que escuchas
> ✍️ lo que escribes

Todo en un mismo lugar.

---

## 🚧 Futuras mejoras

* ❤️ Likes interactivos conectados al backend
* 💾 Guardado en base de datos (MongoDB)
* 👤 Sistema de usuarios real
* 🎵 Integración con Spotify API
* 🔍 Filtros por género

---

## 🙌 Autor

Proyecto creado por **Alexander Rodriguez**

---

## 💬 Notas finales

Este proyecto fue desarrollado como práctica de frontend + backend usando React y Node.js.

---
