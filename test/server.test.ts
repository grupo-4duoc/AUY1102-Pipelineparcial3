import { once } from 'node:events';
import { createAppServer } from '../src/server';

const server = createAppServer();
let baseUrl: string;

beforeAll(async () => {
  expect(server.listening).toBe(false);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('No TCP port');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  if (server.listening) {
    const closed = once(server, 'close');
    server.close();
    await closed;
  }
});

test.each([
  ['/', { name: 'AUY1102-Pipelineparcial3' }],
  ['/health', { status: 'ok' }],
] as const)('GET %s', async (path, expected) => {
  const response = await fetch(baseUrl + path);
  expect(response.status).toBe(200);
  expect(response.headers.get('content-type')).toContain('application/json');
  expect(await response.json()).toEqual(expected);
});

test.each([
  [10, 5],
  [-1.5, 0],
  [0, 0],
])('compares %d and %d', async (a, b) => {
  const response = await fetch(`${baseUrl}/compare?a=${a}&b=${b}`);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    a,
    b,
    isBiggerThan: a > b,
    isSmallerThan: a < b,
    equalsTo: a === b,
  });
});

test.each([
  '',
  'a=1',
  'b=2',
  'a=&b=2',
  'a=1&b=%20',
  'a=abc&b=2',
  'a=1&b=2x',
  'a=NaN&b=0',
  'a=1&b=Infinity',
  'a=-Infinity&b=1',
  'a=1e999&b=1',
  'a=1&a=2&b=3',
])('rejects invalid query "%s"', async (query) => {
  const response = await fetch(`${baseUrl}/compare?${query}`);
  expect(response.status).toBe(400);
  expect(await response.json()).toHaveProperty('error');
});

test('returns 404 for unknown paths', async () => {
  const response = await fetch(`${baseUrl}/missing`);
  expect(response.status).toBe(404);
});

test.each(['/', '/health', '/compare'])('rejects POST %s', async (path) => {
  const response = await fetch(baseUrl + path, { method: 'POST' });
  expect(response.status).toBe(405);
  expect(response.headers.get('allow')).toBe('GET');
});
