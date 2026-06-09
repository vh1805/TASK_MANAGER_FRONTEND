# Task Manager Frontend

This project is a React app built with Vite. It connects to a backend API and is designed to deploy on Vercel.

## Local development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root with this value:
   ```env
   VITE_BASE_URL=https://backend-nu-brown-83.vercel.app
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Environment configuration

The app uses `import.meta.env.VITE_BASE_URL` to determine the backend API host.

- Local development: use `.env`
- Vercel production: set `VITE_BASE_URL` in the Vercel project environment variables

### Required environment variable

```env
VITE_BASE_URL=https://backend-nu-brown-83.vercel.app
```

## Vercel deployment

Use the following settings when deploying this app to Vercel:

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

### Vercel environment variables

In your Vercel project, go to `Settings` → `Environment Variables` and add:

- Name: `VITE_BASE_URL`
- Value: `https://backend-nu-brown-83.vercel.app`
- Environment: `Production` (and `Preview` if you want preview deploys)

This ensures the app does not fall back to `http://localhost:3000` on deployment.

## About the code fix

`src/Config/Route.jsx` now requires `VITE_BASE_URL` for production builds. If it is missing, the app throws a clear error instead of silently using localhost.
