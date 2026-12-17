# yaxgate

Dockerized TypeScript REST API starter — built step by step as a modular foundation.

## Current Status

**v1.0.0 (Foundation)** — Minimal, strictly typed Express + TypeScript API server with environment configuration, health checks, favicon serving, and local `.http` test requests.

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Language:** TypeScript (`strict: true`)
- **Framework:** Express
- **Config:** `dotenv`
- **Tooling:** `tsx`, Prettier, VS Code REST Client (`.http`)

## Getting Started

### 1. Install Dependencies

```bash
npm install

```

### 2. Configure Environment

Copy `.env.example` to `.env` and adjust values as needed:

```bash
cp .env.example .env

```

```env
NODE_ENV=development
PORT=3000
SERVICE_NAME=yaxgate

```

### 3. Run Locally

```bash
# Development (watch mode)
npm run dev

# Typecheck & build
npm run typecheck
npm run build

# Production start
npm start

```

### 4. Format Code

```bash
npm run format
npm run format:check

```

---

## API Endpoints

| Method | Path           | Description                                                  |
| ------ | -------------- | ------------------------------------------------------------ |
| `GET`  | `/`            | Domain-aware greeting (`hello from <domain>`) & service info |
| `GET`  | `/health`      | Basic liveness check (status, uptime, timestamp) + `code`    |
| `GET`  | `/favicon.ico` | Serves `assets/favicon.ico` if present                       |

You can test all endpoints directly from VS Code using `examples/http/hello.http`.

---

## License

## License

[GPL-3.0](./LICENSE) — © [yaxarax](https://github.com/yaxarax)
