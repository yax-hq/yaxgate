import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer, type TestServer } from './helpers/server.js';

interface OpenApiDocument {
    openapi?: string;
    info?: {
        title?: string;
        version?: string;
    };
    paths?: Record<string, unknown>;
}

describe('docs routes', () => {
    let server: TestServer;

    before(async () => {
        server = await startTestServer();
    });

    after(async () => {
        await server.close();
    });

    it('GET /docs/openapi.json returns valid OpenAPI spec with core paths', async () => {
        const res = await fetch(`${server.baseUrl}/docs/openapi.json`);
        assert.equal(res.status, 200);

        const contentType = res.headers.get('content-type') ?? '';
        assert.ok(contentType.includes('application/json'));

        const spec = (await res.json()) as OpenApiDocument;
        assert.ok(spec.openapi?.startsWith('3.'));
        assert.equal(typeof spec.info?.title, 'string');
        assert.ok(spec.paths && typeof spec.paths === 'object');
        assert.ok('/' in spec.paths);
        assert.ok('/health' in spec.paths);
    });

    it('GET /docs serves interactive documentation HTML', async () => {
        const res = await fetch(`${server.baseUrl}/docs`);
        assert.equal(res.status, 200);

        const html = await res.text();
        assert.ok(html.includes('<html') || html.includes('<!doctype html') || html.includes('<!DOCTYPE html'));
    });
});
