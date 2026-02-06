# PizzaHub – Frontend

React + Vite frontend for the PizzaHub pizza delivery app. Ready to deploy on **Vercel**.

## Local development

```bash
npm install
npm run dev
```

Runs at [http://localhost:3000](http://localhost:3000). Without `VITE_API_URL`, the app uses local JSON data for the menu.

## Deploy on Vercel

1. Push this **frontend** folder to its own repo (or use a monorepo and set root to `frontend`).
2. In [Vercel](https://vercel.com), **Import** the project. Root directory: `frontend` (or `.` if the repo only contains frontend).
3. **Environment variables** (optional but recommended for production):
   - `VITE_API_URL` = your backend URL, e.g. `https://your-backend.vercel.app` (no trailing slash).
4. Deploy. Vercel will run `npm run build` and serve the `dist` folder.

## Environment variables

| Variable        | Description                    | Example                          |
|----------------|---------------------------------|----------------------------------|
| `VITE_API_URL` | Backend API base URL (optional) | `https://pizzahub-api.vercel.app` |

If `VITE_API_URL` is not set, the app works offline using bundled pizza/topping data.
