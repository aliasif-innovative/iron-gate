# Irongate Admin Panel

Next.js (App Router) + TypeScript + Tailwind CSS v4.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

Demo login: `admin@irongatesecurity.ae` / `irongate2026`

## Structure

- `src/app/(admin)/` – one route per panel section
- `src/components/` – shell (gate, login, sidebar), editors and UI primitives
- `src/lib/` – types, seed data, localStorage store, form and collection specs

## Limitations

There is no backend. Data lives in the browser's localStorage, and the login is
checked in the browser, so it does not protect anything. Before using this with
real enquiries, add server-side authentication and a database.
