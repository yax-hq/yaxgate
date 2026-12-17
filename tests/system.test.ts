import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer, type TestServer } from './helpers/server.js';

describe('system routes', () => {
    let server: TestServer;

    before(async () => {
        server = await startTestServer();
    });

    after(async () => {
        await server.close();
    });

    it('GET / returns greeting response', async () => {
        const res = await fetch(`${server.baseUrl}/`);
        assert.equal(res.status, 200);

        const body = (await res.json()) as {
            code?: number;
            message?: string;
            service?: string;
        };
        assert.equal(body.code, 200);
        assert.equal(typeof body.message, 'string');
        assert.equal(typeof body.service, 'string');
    });

    it('GET /health returns health payload with code 200', async () => {
        const res = await fetch(`${server.baseUrl}/health`);
        assert.equal(res.status, 200);

        const body = (await res.json()) as {
            code?: number;
            status?: string;
            uptimeSeconds?: number;
            timestamp?: string;
        };

        assert.equal(body.code, 200);
        assert.equal(body.status, 'ok');
        assert.equal(typeof body.uptimeSeconds, 'number');
        assert.equal(typeof body.timestamp, 'string');
    });

    it('GET /favicon.ico responds with 200 or 404 when missing', async () => {
        const res = await fetch(`${server.baseUrl}/favicon.ico`);
        assert.ok(res.status === 200 || res.status === 404);
    });

    it('GET /non-existent-route returns 404', async () => {
        const res = await fetch(`${server.baseUrl}/non-existent-route`);
        assert.equal(res.status, 404);
    });
});
