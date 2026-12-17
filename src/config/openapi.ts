/**
 * OpenAPI specification generator for runtime docs and static builds.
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

import swaggerJsdoc from 'swagger-jsdoc';

export interface OpenApiConfigOptions {
    /** Override base URL (e.g. for static builds or staging). */
    serverUrl?: string;
}

/**
 * Resolves the default API base URL from environment or local port.
 */
export function resolveServerUrl(): string {
    if (process.env.API_BASE_URL) {
        return process.env.API_BASE_URL;
    }

    const port = process.env.PORT || '3000';
    return `http://localhost:${port}`;
}

/**
 * Generates the OpenAPI 3.0 specification from JSDoc/OpenAPI route annotations.
 */
export function createOpenApiSpec(options: OpenApiConfigOptions = {}): Record<string, unknown> {
    const serviceName = process.env.SERVICE_NAME || 'yaxgate';
    const serverUrl = options.serverUrl ?? resolveServerUrl();

    const swaggerOptions: swaggerJsdoc.Options = {
        definition: {
            openapi: '3.0.0',
            info: {
                title: serviceName,
                version: process.env.SERVICE_VERSION || '1.0.0',
                description: `API documentation for ${serviceName}`
            },
            servers: [
                {
                    url: serverUrl,
                    description: 'API base URL'
                }
            ]
        },
        // Matches both TS during dev/tests and compiled JS if needed
        apis: ['./src/routes/**/*.ts', './dist/routes/**/*.js']
    };

    return swaggerJsdoc(swaggerOptions) as Record<string, unknown>;
}
