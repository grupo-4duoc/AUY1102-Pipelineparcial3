import { createServer, ServerResponse } from 'node:http';
import { resolve } from 'node:path';
import { argv } from 'node:process';
import { NumberValueObject } from './value-object';

class Operand extends NumberValueObject {}

function readOperand(params: URLSearchParams, name: string) {
  const values = params.getAll(name);
  if (values.length !== 1 || !values[0].trim()) return Number.NaN;

  return Number(values[0]);
}

function send(response: ServerResponse, status: number, body: object) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}

export function createAppServer() {
  return createServer((request, response) => {
    const target = request.url ?? '/';
    if (!target.startsWith('/')) {
      send(response, 400, { error: 'Invalid request target' });
      return;
    }

    const url = new URL(`http://localhost${target}`);
    if (!['/', '/health', '/compare'].includes(url.pathname)) {
      send(response, 404, { error: 'Not found' });
      return;
    }

    if (request.method !== 'GET') {
      response.setHeader('Allow', 'GET');
      send(response, 405, { error: 'Method not allowed' });
      return;
    }

    if (url.pathname === '/') {
      send(response, 200, { name: 'AUY1102-Pipelineparcial3' });
      return;
    }

    if (url.pathname === '/health') {
      send(response, 200, { status: 'ok' });
      return;
    }

    const first = readOperand(url.searchParams, 'a');
    const second = readOperand(url.searchParams, 'b');
    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      send(response, 400, { error: 'Expected two finite numbers: a and b' });
      return;
    }

    const a = new Operand(first);
    const b = new Operand(second);
    send(response, 200, {
      a: a.value,
      b: b.value,
      isBiggerThan: a.isBiggerThan(b),
      isSmallerThan: a.isSmallerThan(b),
      equalsTo: a.equalsTo(b),
    });
  });
}

if (argv[1] === resolve('dist/server.js')) {
  createAppServer().listen(3000, '0.0.0.0');
}
