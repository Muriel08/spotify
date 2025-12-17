🔹Programación III Examen Final
🔹Alumna: Tamara Cañas

Proyecto full stack que simula funcionalidades básicas de Spotify:
gestión de canciones, playlists, reproducción y autenticación con roles.

🔹Tecnologías utilizadas
Backend

Node.js
NestJS
MongoDB
Mongoose (ORM)
JWT (Autenticación)
Passport
Docker / Docker Compose
Jest (Testing)
Frontend
React
Vite
CSS puro (custom UI)
Fetch API

🔹Instalación y ejecución
Requisitos previos

Docker Desktop instalado y corriendo
Node.js (solo si corrés sin Docker)
Git

🔹 Clonar el repositorio

git clone https://github.com/tu-usuario/spotify-clone.git
cd spotify-clone


🔹Levantar el proyecto con Docker

docker compose up --build


🔹Servicios disponibles:

Backend → http://localhost:3000
Frontend → http://localhost:5173
MongoDB → puerto 27017

🔹Testing

-Desde la carpeta del backend:

npm run test

-o con Docker:

docker compose exec backend npm run test

🔹Frontend

Listado de canciones
Filtros por artista y título
Reproductor con audio
Creación y gestión de playlists
UI desktop
Tema oscuro con acento celeste personalizado
