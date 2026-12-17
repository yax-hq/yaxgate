/**
 * This file is the entry point of the application. It imports the necessary modules, creates an Express application using the `createApp` function, and starts the server on a specified port. It also sets up graceful shutdown hooks to handle termination signals.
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

// Import necessary modules
import 'dotenv/config';

import { createApp } from './app.js';

// Create an Express application and start the server
const port = Number(process.env.PORT ?? 3000);
const app = createApp();
const server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

// Handles any shutdown signals (like SIGTERM or SIGINT) to gracefully close the server and exit the process.
const shutdownHook = (signal: string) => {
    console.log(`Received ${signal}, shutting down...`);
    server.close(() => {
        process.exit(0);
    });
};

process.on('SIGTERM', () => shutdownHook('SIGTERM'));
process.on('SIGINT', () => shutdownHook('SIGINT'));
