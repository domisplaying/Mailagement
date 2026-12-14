# Mailagement

A full-stack MEAN web application enabling users to schedule physical mail deliveries, buy mailing supplies (envelopes & stamps), track order history, and manage user accounts and roles.

**Live Demo:** [https://mailagement.onrender.com/](https://mailagement.onrender.com/)

> **Embedded Demo Datastore:** When `MONGODB_URI` is not configured, [`server/routes/api.js`](server/routes/api.js) automatically launches a seeded in-memory MongoDB-compatible datastore with demo `user` and `admin` accounts, inventory stocks, and sample order history so the app works immediately without external database setup.

## Context

Originally built for the Temasek Polytechnic **FWEB (Full Stack Web Development)** module to demonstrate end-to-end MEAN stack architecture (MongoDB, Express.js, Angular, and Node.js).

## Technologies Used

| Layer | Technologies |
| --- | --- |
| **Frontend Framework** | Angular 12, TypeScript, Angular Material, ng-bootstrap, Bootstrap 4, RxJS |
| **Backend & API** | Node.js, Express.js (`express`), CORS (`cors`), REST API (`/api/*`) |
| **Database & Auth** | MongoDB (`mongodb` via `MONGODB_URI`) + seeded in-memory fallback, `bcryptjs` |
| **Deployment & Hosting** | Render (Free-tier Node Web Service via [`render.yaml`](render.yaml) Blueprint) |

## How It Works

### 1. Angular Frontend (`src/app/`)
- **Authentication & Guards (`auth.service.ts`, `auth.guard.ts`):** Handles registration, login validation (with `bcryptjs` verification on the server), and role-based route access (`user` vs `admin`).
- **Mail & Supply Services (`service.component.ts`, `history.component.ts`, `stock.service.ts`):** Allows logged-in users to book mail dispatches, order envelopes/stamps from inventory, and inspect past mail & purchase records.
- **User & Admin Management (`profile.component.ts`, `users.component.ts`):** Users can edit profiles, while admins can manage stock quantities and user roles.
- Angular services target relative same-origin `/api/*` endpoints so the compiled SPA works identically on `localhost` and production HTTPS origins.

### 2. Express API & Datastore (`server/server.js`, `server/routes/api.js`)
- Serves the compiled Angular production bundle from `dist/mailagement/` with an SPA fallback route (`* -> index.html`) and exposes `/api/*` endpoints for `/stocks`, `/quantity/:_id`, `/authuser`, `/reguser`, `/users`, `/roles/:_id`, `/history`, and `/services`.
- Connects to MongoDB when `MONGODB_URI` is provided; otherwise seeds an in-memory datastore with sample inventory, history, and bcrypt-hashed demo accounts.

## Demo Credentials

- **Demo User:** `demo` / `demo1234`
- **Demo Admin:** `admin` / `admin1234`

## Deployment on Render

This project is configured for **Render** via [`render.yaml`](render.yaml):

- **Runtime:** `node` (`NODE_VERSION=18.20.4`, `NODE_OPTIONS=--openssl-legacy-provider` for Angular 12 / Webpack 5)
- **Build Command:** `npm install --legacy-peer-deps && npm run build:prod`
- **Start Command:** `node server/server.js`

Want to deploy your own copy? Use Render's Blueprint deploy link:  
[Deploy to Render](https://render.com/deploy?repo=https://github.com/domisplaying/Mailagement)

## Project Structure

```text
Mailagement/
├── server/
│   ├── server.js          # Express server serving dist/mailagement & /api routes
│   └── routes/api.js      # REST API + MongoDB / seeded in-memory fallback
├── src/
│   └── app/               # Angular 12 components, models, guards & services
├── angular.json
├── package.json
└── render.yaml            # Render Blueprint deployment configuration
```

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/domisplaying/Mailagement.git
   cd Mailagement
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Build the Angular production bundle and start the Express server (set `NODE_OPTIONS=--openssl-legacy-provider` on Node 17+):
   ```bash
   # Windows PowerShell
   $env:NODE_OPTIONS="--openssl-legacy-provider"; npm run build:prod
   npm start
   ```

4. Open [http://127.0.0.1:3000/](http://127.0.0.1:3000/) and sign in with `demo` / `demo1234` or `admin` / `admin1234`.
