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

Project architecture, local setup details, and git/branch workflow are documented in the [yaxgate Wiki](https://github.com/yaxarax/yaxgate/wiki).

Interactive API documentation will follow later via`/docs`.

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

| Method | Path           | Description                                                  |
| ------ | -------------- | ------------------------------------------------------------ |
| `GET`  | `/`            | Domain-aware greeting (`hello from <domain>`) & service info |
| `GET`  | `/health`      | Basic liveness check (status, uptime, timestamp) + `code`    |
| `GET`  | `/favicon.ico` | Serves `assets/favicon.ico` if present                       |

You can test all endpoints directly from VS Code using `examples/http/hello.http`.

---

## License

[GPL-3.0](./LICENSE) — © [yaxarax](https://github.com/yaxarax)
