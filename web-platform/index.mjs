import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(currentDir, 'index.html'), 'utf8');
const places = fs.readFileSync(path.join(currentDir, 'places.json'), 'utf8');

export const handler = async (event) => {
    const requestPath = event.rawPath ?? event.path ?? '/';

    if (requestPath === '/places.json') {
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: places,
        };
    }

    if (requestPath === '/' || requestPath === '/index.html') {
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
            body: html,
        };
    }

    return {
        statusCode: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        body: 'Not found',
    };
};