# 🔐 JWT Auth Demo — t04M08

API REST con autenticación y autorización usando JWT, bcryptjs y Express. Incluye frontend académico que visualiza las partes del token en tiempo real.

---

## 🛠️ Tecnologías

- Node.js
- Express
- JSON Web Token (jsonwebtoken)
- bcryptjs
- dotenv
- nodemon
- Bootstrap 5

---

## 📁 Estructura

```
t04M08/
├── middlewares/
│   └── auth.js
├── public/
│   ├── components/
│   │   ├── navbar.html
│   │   └── footer.html
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   ├── js/
│   │   ├── components.js
│   │   ├── register.js
│   │   ├── login.js
│   │   └── perfil.js
│   ├── register.html
│   ├── login.html
│   └── perfil.html
├── index.js
├── usuarios.json
├── .env.example
└── package.json
```

---

## ⚙️ Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd t04M08

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env
cp .env.example .env
# Editar .env con tu JWT_SECRET

# 4. Iniciar servidor
npm run dev
```

---

## 🔑 Variables de entorno

```
PORT=3000
JWT_SECRET=tu_clave_secreta
JWT_EXPIRES=15m
```

---

## 📡 Endpoints

| Método | Ruta           | Descripción                    | Auth  |
| ------ | -------------- | ------------------------------ | ----- |
| POST   | /auth/register | Registrar usuario              | No    |
| POST   | /auth/login    | Iniciar sesión y obtener token | No    |
| GET    | /api/perfil    | Ver perfil del usuario         | ✅ Sí |

---

## 📋 Ejemplos de uso

**Registro:**

```json
POST /auth/register
{
  "nombre": "Jorge",
  "email": "jorge@mail.com",
  "password": "123456"
}
```

**Login:**

```json
POST /auth/login
{
  "email": "jorge@mail.com",
  "password": "123456"
}
```

**Perfil protegido:**

```
GET /api/perfil
Authorization: Bearer <token>
```

---

## 📸 Screenshots

### Registro

![Registro](public/img/01Registro.png)

### Registro exitoso

![Registro exitoso](public/img/02RegistroExitoso.png)

### Login

![Login](public/img/03LoginExitoso01.png)

### Visualizador JWT

![Visualizador JWT](public/img/04LoginExitoso02.png)

### Perfil protegido

![Perfil protegido](public/img/05PerfilProtegido01.png)

### Countdown activo

![Countdown](public/img/06PerfilProtegido02.png)

### Usuarios hasheados

![Usuarios JSON](public/img/07UsuariosCreadosHacheados.png)

---

## ✍️ Autor

**Jorge Bosch**  
Aprendiz de Desarrollo FullStack Javascript  
Bootcamp Desafío Latam — Módulo 8
