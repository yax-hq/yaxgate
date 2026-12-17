/**
 * Static OpenAPI and Scalar documentation builder for GitHub Pages and local previews.
 *
 * Copyright (C) 2026 yaxarax
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 * @since 1.0.0
 * @version 1.0.0
 * @author yaxarax
 * @license GPL-3.0-or-later
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createOpenApiSpec } from '../src/config/openapi.js';

// Output directory for generated static documentation artifacts
const outDir = resolve('docs-dist');

/**
 * Generates static OpenAPI JSON and Scalar HTML files inside `docs-dist/`.
 */
async function buildDocs(): Promise<void> {
    // Ensure target directory exists before writing artifacts
    await mkdir(outDir, { recursive: true });

    // Build OpenAPI spec using optional static base URL override
    const spec = createOpenApiSpec({
        serverUrl: process.env.DOCS_SERVER_URL ?? ''
    });

    // Write formatted OpenAPI specification for static hosting
    await writeFile(resolve(outDir, 'openapi.json'), `${JSON.stringify(spec, null, 2)}\n`, 'utf8');

    // Resolve service title for the HTML document title
    const serviceTitle = String((spec.info as { title?: string } | undefined)?.title ?? 'API Docs');

    // Render standalone Scalar API Reference HTML pointing to local openapi.json
    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${serviceTitle}</title>
  </head>
  <body>
    <script id="api-reference" data-url="./openapi.json"></script>
    <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
  </body>
</html>
`;

    await writeFile(resolve(outDir, 'index.html'), html, 'utf8');
}

// Execute build and exit non-zero on failure so CI catches build errors
buildDocs().catch((err: unknown) => {
    console.error(err);
    process.exitCode = 1;
});
