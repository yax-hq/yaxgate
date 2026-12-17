/**
 * System and status routes for service discovery and liveness checks.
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

import { Router, type Request, type Response } from 'express';
import { resolveDomainName } from '../utils/request.js';
import { HttpStatus } from '../types/http.js';

/**
 * Creates the router for top-level system and health endpoints.
 *
 * @returns Configured Express router for system routes.
 */
export function createSystemRouter(): Router {
    const router = Router();

    // Service root endpoint for basic metadata and smoke verification
    router.all('/', (req: Request, res: Response) => {
        const domainName = resolveDomainName(req);

        res.status(HttpStatus.OK).json({
            code: HttpStatus.OK,
            message: `Hello from ${domainName}`,
            service: process.env.SERVICE_NAME || 'yaxgate'
        });
    });

    // Liveness endpoint returning runtime status, uptime, and current timestamp
    router.all('/health', (_req: Request, res: Response) => {
        res.status(HttpStatus.OK).json({
            code: HttpStatus.OK,
            status: 'ok',
            uptimeSeconds: Math.floor(process.uptime()),
            timestamp: new Date().toISOString()
        });
    });

    return router;
}
