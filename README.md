# yaxgate

Dockerized TypeScript REST API starter — built step by step as a modular foundation.

## Current Status

**v1.0.0 (Foundation)** — Minimal, strictly typed Express + TypeScript API server with environment configuration, health checks, favicon serving, and local `.http` test requests.

---

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Language:** TypeScript (`strict: true`)
- **Framework:** Express
- **Config:** `dotenv`
- **Tooling:** `tsx`, Prettier, VS Code REST Client (`.http`)

## Wiki & Documentation

Project architecture, local setup details, and git/branch workflow are documented in the [yaxgate Wiki](https://github.com/yaxarax/yaxgate/wiki). Interactive API documentation is available at `/docs`.

---

## Quick STart

#### Install Dependencies and configure enviroment

```bash
npm install
cp .env.example .env
npm run dev
```

#### `.env`

```env
NODE_ENV=development
PORT=3000
SERVICE_NAME=yaxgate

```

---

## API Endpoints

| Method | Path                 | Description                                                  |
| ------ | -------------------- | ------------------------------------------------------------ |
| `GET`  | `/`                  | Domain-aware greeting (`hello from <domain>`) & service info |
| `GET`  | `/docs`              | Interactive OpenAPI documentation (Scalar UI)                |
| `GET`  | `/docs/openapi.json` | Dynamically generated OpenAPI 3.1 specification              |
| `GET`  | `/health`            | Basic liveness check (status, uptime, timestamp) + `code`    |
| `GET`  | `/favicon.ico`       | Serves `assets/favicon.ico` if present                       |

You can test all endpoints directly from VS Code using `examples/http/hello.http`.

---

## Docker

Build and run `yaxgate` locally with Docker or Docker Compose:

```bash
# Build and start in detached mode
docker compose up -d --build

# Stop and remove containers
docker compose down

```

Or build and run the image directly:

```bash
docker build -t yaxgate:local .
docker run --rm -p 3000:3000 --env-file .env.example yaxgate:local

```

Configuration is controlled via environment variables (`NODE_ENV`, `PORT`, `SERVICE_NAME`) and includes a `/health` container healthcheck.

---

## License

[GPL-3.0](./LICENSE) — © [yaxarax](https://github.com/yaxarax)
