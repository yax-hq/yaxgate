/**
 * Configures and initializes the Express application with core middleware and routes.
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

import fs from 'node:fs';
import path from 'node:path';
import express, { type Express } from 'express';
import favicon from 'serve-favicon';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';
import { createRootRouter } from './routes/index.js';
import { createDocsRouter } from './routes/docs.route.js';

/**
 * Creates and configures the Express application instance.
 *
 * @returns Configured Express application ready to be bound to an HTTP server.
 */
export function createApp(): Express {
    const app = express();

    // Disable the 'X-Powered-By' header to reduce fingerprinting
    app.disable('x-powered-by');

    // Serve favicon early if present so browser requests do not hit 404 or error handlers
    const faviconPath = path.resolve(process.cwd(), 'assets/favicon.ico');
    if (fs.existsSync(faviconPath)) {
        app.use(favicon(faviconPath));
    }

    // Parse incoming JSON and URL-encoded request bodies before routing
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Mount application and versioned API routes before fallback handlers
    app.use(createRootRouter());

    // Mount docs route at /docs
    app.use('/docs', createDocsRouter());

    // Catch-all 404 handler and centralized error handler at the end of the pipeline
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}
