/**
 * Centralized 404 and unhandled error middlewares for the Express application.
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

import type { NextFunction, Request, Response } from 'express';
import { HttpStatus } from '../types/http.js';

/**
 * Handles requests that did not match any registered route.
 *
 * @param _req - Incoming Express request object.
 * @param res - Outgoing Express response object.
 */
export function notFoundHandler(_req: Request, res: Response): void {
    res.status(HttpStatus.NOT_FOUND).json({
        code: HttpStatus.NOT_FOUND,
        error: 'Not Found'
    });
}

/**
 * Catches unhandled errors passed via `next(err)` or thrown in middleware/routes.
 *
 * Keeps all four parameters so Express recognizes it as an error-handling middleware.
 *
 * @param err - Thrown or forwarded error value.
 * @param _req - Incoming Express request object.
 * @param res - Outgoing Express response object.
 * @param _next - Express next middleware function.
 */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
    console.error('Unhandled error:', err);

    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        code: HttpStatus.INTERNAL_SERVER_ERROR,
        error: 'Internal Server Error'
    });
}
