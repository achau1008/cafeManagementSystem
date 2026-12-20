# Cafe Management System - Backend (Auth only)

Simple Node.js + Express authentication and authorization.
Users are stored in a JavaScript array (no database), so **all users are lost when the server restarts**.

## 1. Install and run

```bash
cd backend
npm install
cp .env.example .env     # then open .env and set JWT_SECRET
npm run dev              # auto-restarts on file changes
# or: npm start
```

Server: http://localhost:4000 - Health check: http://localhost:4000/api/health
Requires Node.js 22 or newer (same as your frontend).

## 2. Environment variables (.env)

| Variable               | What it does                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | Port the backend listens on (4000, because Next.js uses 3000).                                                      |
| `NODE_ENV`             | `development` or `production`. In production, cookies are `Secure` (HTTPS only).                                    |
| `FRONTEND_URL`         | Exact address of your Next.js app. CORS only allows this origin.                                                    |
| `JWT_SECRET`           | Secret used to sign tokens. Anyone who knows it can forge logins. Make it long and random.                          |
| `JWT_EXPIRES_IN`       | How long a token is valid (`15m`, `1h`, `1d`...).                                                                   |
| `COOKIE_MAX_AGE_DAYS`  | How long the browser keeps the cookie. Keep it matching `JWT_EXPIRES_IN`.                                           |
| `COOKIE_SAME_SITE`     | `lax` (default), `strict` or `none`. Use `none` only when frontend and backend are on different domains over HTTPS. |
| `ADMIN_*`, `KITCHEN_*` | Name, email and password of the starter admin and kitchen accounts created at every startup.                        |

Generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## 3. Folder structure

```
backend/
  package.json            dependencies and npm scripts
  .env.example            template of settings (safe to share)
  .env                    your real settings (never commit)
  .gitignore              keeps .env and node_modules out of Git
  src/
    server.js             starts the app, wires everything together
    routes/               WHICH URL runs WHICH function
    controllers/          WHAT happens for each URL
    middleware/           checks that run BEFORE controllers
    data/users.js         the in-memory "database"
    utils/token.js        JWT and cookie helpers
```

## 4. Starter accounts

| Role    | Email            | Password      |
| ------- | ---------------- | ------------- |
| admin   | admin@cafe.com   | Admin@12345   |
| kitchen | kitchen@cafe.com | Kitchen@12345 |

Customers create their own account with `/api/auth/register`.

## 5. API reference

| Method | URL                  | Who can call                    | Body                              |
| ------ | -------------------- | ------------------------------- | --------------------------------- |
| POST   | /api/auth/register   | anyone (creates a **customer**) | `{ "name", "email", "password" }` |
| POST   | /api/auth/login      | anyone                          | `{ "email", "password" }`         |
| POST   | /api/auth/logout     | anyone                          | none                              |
| GET    | /api/auth/me         | any logged-in user              | none                              |
| GET    | /api/admin/dashboard | admin only                      | none                              |
| GET    | /api/kitchen/orders  | kitchen only                    | none                              |

Status codes: 200 OK, 201 Created, 400 bad input, 401 not logged in / bad credentials, 403 logged in but wrong role, 404 unknown route, 409 email already used, 500 server error.

## 6. Testing with Postman

Postman stores cookies automatically for the same host (`localhost`), so after login you do not need to copy the token.

1. **POST** `http://localhost:4000/api/auth/register`, Body -> raw -> JSON:
   `{ "name": "Alice", "email": "alice@test.com", "password": "password123" }` -> 201
2. **POST** `/api/auth/login` with `{ "email": "alice@test.com", "password": "password123" }` -> 200. In the response **Cookies** tab, `token` appears with HttpOnly ticked.
3. **GET** `/api/auth/me` -> 200 with Alice's details.
4. **GET** `/api/admin/dashboard` -> **403** (Alice is a customer).
5. Log in as `admin@cafe.com` / `Admin@12345`, then **GET** `/api/admin/dashboard` -> 200. `/api/kitchen/orders` -> 403.
6. Log in as `kitchen@cafe.com` / `Kitchen@12345`, then **GET** `/api/kitchen/orders` -> 200.
7. **POST** `/api/auth/logout` -> cookie removed, `/api/auth/me` -> 401.

Try registering with `"role": "admin"` in the body: the account is still created as `customer`.

## 7. Using it from your Next.js frontend later

Browsers only send the cookie if you opt in:

```ts
fetch("http://localhost:4000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include", // required for cookies
  body: JSON.stringify({ email, password }),
});
```

## 8. Limits to know about (learning project)

- Users vanish on restart (old tokens then return 401 - just register/login again).
- No rate limiting, so login can be brute-forced. Add `express-rate-limit` before going live.
- No CSRF token. `SameSite=Lax` covers the common cases for this setup.
- Always use HTTPS and `NODE_ENV=production` when deployed.
