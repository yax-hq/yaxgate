/**
 * Request-related utility helpers for extracting and normalizing incoming HTTP metadata.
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

import type { Request } from 'express';

/**
 * Resolves the domain or host name for an incoming Express request.
 *
 * @param req - Incoming Express request object.
 * @returns Resolved hostname without port, Host header fallback, or `'unknown'`.
 */
export function resolveDomainName(req: Request): string {
    // Prefer req.hostname, fall back to the Host header, and default to 'unknown'
    return req.hostname || req.get('host') || 'unknown';
}
