# StudyAbroadHelp Dashboard

A modern, responsive, and production-ready dashboard application built with **Next.js**, **Material UI (MUI)**, **Zustand**, and **NextAuth.js** as part of a frontend technical assessment.

---

## 🚀 Live Preview

> Run locally using the steps below.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework with App Router and SSR |
| [Material UI (MUI v9)](https://mui.com/) | Component library and theming |
| [Zustand v5](https://zustand-demo.pmnd.rs/) | Lightweight global state management |
| [NextAuth.js v4](https://next-auth.js.org/) | Secure session-based authentication |
| [Axios](https://axios-http.com/) | HTTP client for API requests |
| [TypeScript](https://www.typescriptlang.org/) | Type safety throughout the codebase |

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

Open `.env.local` and set:

```env
NEXTAUTH_SECRET=your_strong_random_secret_here
NEXTAUTH_URL=http://localhost:3000
```

> To generate a secure secret: `openssl rand -base64 32`

### 4. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🔐 Login Credentials

This app authenticates against the [DummyJSON](https://dummyjson.com/docs/auth) API. Use any valid DummyJSON user:

| Field | Value |
|---|---|
| Username | `emilys` |
| Password | `emilyspass` |

---

## 🌐 API — DummyJSON

All data is fetched from [https://dummyjson.com](https://dummyjson.com), a free fake REST API for testing.

| Endpoint | Description |
|---|---|
| `POST /auth/login` | User authentication |
| `GET /users` | Paginated list of users |
| `GET /users/search?q=` | Search users by name |
| `GET /users/:id` | Single user detail |
| `GET /products` | Paginated list of products |
| `GET /products/search?q=` | Search products |
| `GET /products/categories` | All product categories |
| `GET /products/category/:name` | Products filtered by category |
| `GET /products/:id` | Single product detail |

---

## 🗂 Project Structure

```
src/
├── app/
│   ├── api/auth/[...nextauth]/  # NextAuth API route
│   ├── login/                   # Login page
│   ├── users/                   # Users list + detail pages
│   ├── products/                # Products list + detail pages
│   └── layout.tsx               # Root layout with providers
├── components/
│   ├── Header.tsx               # Navigation bar
│   └── Providers.tsx            # MUI theme + session providers
└── store/
    ├── useAuthStore.ts          # Auth state (Zustand + persist)
    ├── useUsersStore.ts         # Users state with caching
    └── useProductsStore.ts      # Products state with caching
```

---

## 🧠 State Management — Zustand

[Zustand](https://github.com/pmndrs/zustand) was chosen over Redux for these reasons:

- **Zero boilerplate** — no providers, reducers, or action types required
- **Async actions built-in** — API calls live directly inside the store
- **Tiny footprint** — ideal for small-to-medium apps where Redux is overkill
- **Persistence** — the auth store uses `zustand/middleware` `persist` to survive page refreshes

---

## ⚡ Caching Strategy

A **client-side cache** is implemented inside `useUsersStore` and `useProductsStore` to avoid redundant API calls.

**How it works:**

1. Each API call generates a unique `cacheKey` from its parameters (page, limit, search term, category).
2. Before calling the API, the store checks if data for that key already exists in memory.
3. **Cache hit** → data is instantly loaded from memory (no spinner, no network request).
4. **Cache miss** → the API is called and the result is stored in the cache for future use.

**Result:** Navigating between previously visited pages is instantaneous, providing a seamless user experience.

---

## 📋 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 🔒 Security Notes

- `.env.local` is **gitignored** and never committed
- `NEXTAUTH_SECRET` must be a strong random string in production
- No API keys or secrets are hardcoded in the source code
