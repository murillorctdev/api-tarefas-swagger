const { test } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const { criarApp } = require('../src/app');

test('CRUD completo', async () => {
  const app = criarApp();
  const c = await request(app).post('/tarefas').send({ titulo: ' Teste ' }).expect(201);
  assert.strictEqual(c.body.titulo, 'Teste');
  await request(app).get(`/tarefas/${c.body.id}`).expect(200);
  const u = await request(app).put(`/tarefas/${c.body.id}`).send({ titulo: 'Novo', concluida: true }).expect(200);
  assert.strictEqual(u.body.concluida, true);
  const f = await request(app).get('/tarefas?concluida=true').expect(200);
  assert.strictEqual(f.body.length, 1);
  await request(app).delete(`/tarefas/${c.body.id}`).expect(204);
  await request(app).get(`/tarefas/${c.body.id}`).expect(404);
});

test('validação e erros', async () => {
  const app = criarApp();
  await request(app).post('/tarefas').send({}).expect(400);
  await request(app).post('/tarefas').send({ titulo: 'x', concluida: 'sim' }).expect(400);
  await request(app).post('/tarefas').set('Content-Type', 'application/json').send('{ruim').expect(400);
  await request(app).get('/tarefas/abc').expect(400);
  await request(app).post('/tarefas').send({ titulo: 'a' }).expect(201);
  await request(app).delete('/tarefas/1.00000000000000001').expect(400);
  await request(app).get('/tarefas/01').expect(400);
  await request(app).get('/tarefas/1').expect(200);
  await request(app).post('/tarefas').send({ titulo: '😀'.repeat(200) }).expect(201);
  await request(app).post('/tarefas').send({ titulo: '😀'.repeat(201) }).expect(400);
  await request(app).get('/tarefas?concluida=talvez').expect(400);
  await request(app).get('/nada').expect(404);
});

test('docs e health', async () => {
  const app = criarApp();
  await request(app).get('/health').expect(200);
  const s = await request(app).get('/openapi.json').expect(200);
  assert.strictEqual(s.body.openapi, '3.0.3');
  await request(app).get('/docs/').expect(200);
});
