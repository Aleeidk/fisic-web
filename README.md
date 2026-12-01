# Fisic Web

Fisic Web es una aplicación web educativa de física pensada para estudiantes. Reúne
calculadoras interactivas, lecciones teóricas, videos, comentarios de la comunidad y
un sistema de cuentas de usuario, todo en una interfaz sencilla y responsiva.

## Funcionalidades

- **Calculadoras de física** organizadas en tres áreas:
  - Mecánica clásica (distancia, tiempo, velocidad, aceleración, etc.).
  - Termodinámica (leyes de los gases, entropía, primera y segunda ley).
  - Electromagnetismo (ley de Coulomb, ley de Ohm, campo y potencial eléctrico).
- **Lecciones** de mecánica, termodinámica, electromagnetismo y aplicaciones
  (medicina y tecnología).
- **Videos** educativos integrados.
- **Comentarios de la comunidad**.
- **Registro e inicio de sesión** con correo/contraseña y con Google (Firebase Auth).
- **Dashboard de usuario**.
- Páginas informativas: nosotros, política de privacidad, términos y contacto.

## Stack tecnológico

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Firebase](https://firebase.google.com/) (Auth + Firestore)
- [Jest](https://jestjs.io/) + [Testing Library](https://testing-library.com/)
- Backend opcional en [Express](https://expressjs.com/) + [Nodemailer](https://nodemailer.com/) para el formulario de contacto.

## Requisitos

- Node.js 18 o superior.
- npm.

## Cómo correrla en local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Copia el archivo de variables de entorno de ejemplo y complétalo con tus valores:

   ```bash
   cp .env.example .env
   ```

   Variables disponibles (ver `.env.example`):

   | Variable | Descripción |
   | --- | --- |
   | `VITE_FIREBASE_API_KEY` | API key del proyecto de Firebase. |
   | `VITE_FIREBASE_AUTH_DOMAIN` | Dominio de autenticación de Firebase. |
   | `VITE_FIREBASE_PROJECT_ID` | ID del proyecto de Firebase. |
   | `VITE_FIREBASE_STORAGE_BUCKET` | Bucket de almacenamiento de Firebase. |
   | `VITE_FIREBASE_MESSAGING_SENDER_ID` | Sender ID de Firebase. |
   | `VITE_FIREBASE_APP_ID` | App ID de Firebase. |
   | `VITE_FIREBASE_MEASUREMENT_ID` | Measurement ID (Analytics) de Firebase. |
   | `VITE_API_URL` | URL base del backend del formulario de contacto (opcional). |
   | `VITE_GOOGLE_DRIVE_API_KEY` | Clave de API de Google Drive para los videos (opcional). |

   > Las calculadoras y las lecciones funcionan aunque no configures Firebase. Si faltan
   > las variables de Firebase, el inicio de sesión y el registro muestran un aviso de
   > "autenticación no configurada" y la app sigue cargando con normalidad.

3. Arranca el servidor de desarrollo:

   ```bash
   npm run dev
   ```

## Cómo compilarla

```bash
npm run build
```

El resultado se genera en la carpeta `dist/`. Puedes previsualizarlo con:

```bash
npm run preview
```

## Pruebas y lint

```bash
npm test
npm run lint
```

## Despliegue en Vercel

1. Importa el repositorio en Vercel.
2. Configura:
   - **Root Directory**: la raíz del repositorio.
   - **Build Command**: `npm run build`.
   - **Output Directory**: `dist`.
3. Agrega las variables de entorno del apartado anterior en la configuración del
   proyecto de Vercel.
4. Despliega.

El archivo `vercel.json` ya incluye el rewrite necesario para el enrutado del lado del
cliente (`/index.html`).

## Backend opcional (formulario de contacto)

El formulario de contacto puede usar un pequeño backend incluido en `server.js` que envía
correos con Nodemailer y Gmail OAuth. Para usarlo:

1. Rellena las credenciales OAuth en `server.js` (hoy son placeholders: `CLIENT_ID`,
   `CLIENT_SECRET`, `REFRESH_TOKEN`). No subas credenciales reales al repositorio.
2. Inicia el servidor:

   ```bash
   npm start
   ```

   El servidor escucha en el puerto `5000` por defecto (configurable con la variable
   `PORT`).
3. Define `VITE_API_URL` en tu `.env` apuntando a ese backend (por ejemplo
   `http://localhost:5000`). Si `VITE_API_URL` no está definida, el formulario muestra
   "Formulario no disponible por el momento" y no realiza la petición.

## Despliegue anterior

La versión previa de la app está publicada en Firebase:
<https://fisic-web.firebaseapp.com/>

## Licencia

MIT. Consulta el archivo [LICENSE](./LICENSE).
