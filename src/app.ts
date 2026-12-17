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

// Import necessary modules from Node.js and Express
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import favicon from 'serve-favicon';

export function createApp() {
    const app = express();

    // Disable the 'X-Powered-By' header for security reasons
    app.disable('x-powered-by');

    // Serve the favicon if it exists in the assets directory
    const faviconPath = path.resolve(process.cwd(), 'assets/favicon.ico');
    if (fs.existsSync(faviconPath)) {
        app.use(favicon(faviconPath));
    }

    // Middleware to parse incoming JSON and URL-encoded payloads
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Root endpoint for some general information about the service
    app.all('/', (_req: Request, res: Response) => {
        res.status(200).json({
            message: 'Hello World',
            service: 'yaxgate'
        });
    });

    // Health check endpoint to verify that the server is running
    app.all('/health', (_req: Request, res: Response) => {
        res.status(200).json({
            status: 'ok',
            uptimeSeconds: Math.floor(process.uptime()),
            timestamp: new Date().toISOString()
        });
    });

    // Catch-all route for undefined endpoints
    app.use((_req: Request, res: Response) => {
        res.status(404).json({
            error: 'Not Found'
        });
    });

    // Any unhandled errors will be caught by this middleware and return a 500 response
    app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
        console.error('Unhandled error:', err);
        res.status(500).json({
            error: 'Internal Server Error'
        });
    });

    return app;
}
