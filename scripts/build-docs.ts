import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import swaggerJsdoc from 'swagger-jsdoc';

const outDir = resolve('docs-dist');
mkdirSync(outDir, { recursive: true });

const spec = swaggerJsdoc({
    failOnErrors: true,
    definition: {
        openapi: '3.1.0',
        info: {
            title: process.env.SERVICE_NAME || 'yaxgate',
            version: '1.0.0',
            description: 'Modular TypeScript REST API'
        }
    },
    apis: ['./src/routes/**/*.ts']
});

writeFileSync(resolve(outDir, 'openapi.json'), JSON.stringify(spec, null, 2));

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>yaxgate API Docs</title>
  </head>
  <body>
    <script
      id="api-reference"
      data-url="./openapi.json"
      src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"
    ></script>
  </body>
</html>
`;

writeFileSync(resolve(outDir, 'index.html'), html);
