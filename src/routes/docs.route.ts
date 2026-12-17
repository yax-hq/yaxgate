import { Router } from 'express';
import swaggerJsdoc from 'swagger-jsdoc';
import { Scalar } from '@scalar/express-api-reference';

export function createDocsRouter(): Router {
    const router = Router();

    const openApiSpec = swaggerJsdoc({
        failOnErrors: true,
        definition: {
            openapi: '3.1.0',
            info: {
                title: process.env.SERVICE_NAME || 'yaxgate',
                version: '1.0.0',
                description: 'Modular TypeScript REST API'
            }
        },
        apis: ['./src/routes/**/*.ts', './dist/routes/**/*.js']
    });

    router.get('/openapi.json', (_req, res) => {
        res.json(openApiSpec);
    });

    router.use(
        '/',
        Scalar({
            url: '/docs/openapi.json',
            theme: 'default'
        })
    );

    return router;
}
