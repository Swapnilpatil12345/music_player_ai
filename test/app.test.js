import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';

test('GET / responds with HTML page', async () => {
  const response = await request(app).get('/');

  assert.equal(response.status, 200);
  assert.match(response.headers['content-type'], /text\/html/);
});

test('GET /api/songs responds with song list', async () => {
  const response = await request(app).get('/api/songs');

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(response.body));
  assert.equal(response.body.length, 16);

  const firstSong = response.body[0];
  assert.deepEqual(Object.keys(firstSong).sort(), ['id', 'title', 'url']);
  assert.equal(firstSong.id, 1);
});
