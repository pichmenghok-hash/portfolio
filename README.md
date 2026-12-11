# Menghok Digital

The Menghok Digital website: an Angular front-end and an ASP.NET Core API for the contact form.

| Folder | What it is |
|---|---|
| `frontend/` | Angular 22 site, prerendered to static HTML and hosted on Cloudflare (to be served at https://menghok.online) |
| `backend/` | .NET 10 API (`MenghokDigital.Api`) with tests (`MenghokDigital.Api.Tests`) |
| `Developer/Hosting/Portfolio/` | The earlier plain-HTML version, kept for reference |

## Run it locally

Open two terminals.

```bash
# 1. API, on http://localhost:5237
cd backend/MenghokDigital.Api
dotnet run

# 2. Website, on http://localhost:4300
cd frontend
npm install
npm start
```

## Change the content

All the text, services, projects and contact details are in `frontend/src/app/content.ts`.

## Contact form

The form posts to `POST /api/contact`, and the API forwards the message to a Telegram chat through a bot.

The API needs two settings, given as environment variables on the host (never commit them):

| Variable | Value |
|---|---|
| `Telegram__BotToken` | The token BotFather gives you for your bot |
| `Telegram__ChatId` | The id of the chat that should receive the messages |

For local testing, store them with user secrets instead:

```bash
cd backend/MenghokDigital.Api
dotnet user-secrets init
dotnet user-secrets set "Telegram:BotToken" "<token>"
dotnet user-secrets set "Telegram:ChatId" "<chat id>"
```

Without these the API answers 503 and the form tells the visitor to use Telegram directly.

The website only shows the form when `apiUrl` is set in `frontend/src/environments/environment.ts`. While it is empty, visitors see the direct contact links only.

## Tests

```bash
cd backend
dotnet test MenghokDigital.slnx
```

## Deploy

The website is hosted on Cloudflare and the API on Render. Both build from this GitHub repository.

### API on Render

1. Create a **Web Service** from this repository.
2. Root directory: `backend/MenghokDigital.Api`. Runtime: **Docker** (it uses the `Dockerfile` in that folder).
3. Health check path: `/health`.
4. Add the environment variables `Telegram__BotToken` and `Telegram__ChatId`.
5. Optional: add the custom domain `api.menghok.online` in Render and point a CNAME record at it in Cloudflare DNS.

The API accepts browser requests from `https://menghok.online`, `https://www.menghok.online` and the Cloudflare address `https://menghok-digital-web.pichmenghok1.workers.dev` (see `Cors:AllowedOrigins` in `appsettings.json`).

### Website on Cloudflare

The site is a Cloudflare Worker that only serves static files. Its settings are in `frontend/wrangler.jsonc`.

1. In Cloudflare, create a **Worker** from this repository, named `menghok-digital-web` (the `name` in `wrangler.jsonc`).
2. Root directory: `frontend`. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. Add the custom domain `menghok.online` to the Worker (not done yet: the domain still points at the earlier Firebase site).
4. The API address is in `frontend/src/environments/environment.ts`. Change it there and push; Cloudflare rebuilds the site.

An address that is not a page gets `frontend/public/404.html` with a 404 status.
