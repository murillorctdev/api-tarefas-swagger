const express = require('express');
const swaggerUi = require('swagger-ui-express');
const spec = require('./openapi');

function validar(b) {
  if (!b || typeof b !== 'object' || Array.isArray(b)) return 'Corpo JSON obrigatório';
  if (typeof b.titulo !== 'string' || !b.titulo.trim()) return 'titulo é obrigatório';
  if ([...b.titulo].length > 200) return 'titulo deve ter até 200 caracteres';
  if (b.concluida !== undefined && typeof b.concluida !== 'boolean') return 'concluida deve ser booleano';
  return null;
}

function criarApp() {
  const app = express();
  const tarefas = new Map();
  let proximoId = 1;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '10kb' }));

  app.get('/', (_req, res) => res.redirect('/docs'));
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.get('/openapi.json', (_req, res) => res.json(spec));
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));

  const buscar = (req, res, next) => {
    const id = /^[1-9]\d*$/.test(req.params.id) ? Number(req.params.id) : NaN;
    if (!Number.isSafeInteger(id)) return res.status(400).json({ erro: 'id inválido' });
    const t = tarefas.get(id);
    if (!t) return res.status(404).json({ erro: 'Tarefa não encontrada' });
    req.tarefa = t;
    next();
  };

  app.get('/tarefas', (req, res) => {
    let lista = [...tarefas.values()];
    const { concluida } = req.query;
    if (concluida === 'true' || concluida === 'false') lista = lista.filter((t) => t.concluida === (concluida === 'true'));
    else if (concluida !== undefined) return res.status(400).json({ erro: 'concluida deve ser true ou false' });
    res.json(lista);
  });

  app.post('/tarefas', (req, res) => {
    const e = validar(req.body);
    if (e) return res.status(400).json({ erro: e });
    if (tarefas.size >= 1000) return res.status(507).json({ erro: 'Limite de tarefas atingido' });
    const t = { id: proximoId++, titulo: req.body.titulo.trim(), concluida: req.body.concluida ?? false, criadaEm: new Date().toISOString() };
    tarefas.set(t.id, t);
    res.status(201).location(`/tarefas/${t.id}`).json(t);
  });

  app.get('/tarefas/:id', buscar, (req, res) => res.json(req.tarefa));

  app.put('/tarefas/:id', buscar, (req, res) => {
    const e = validar(req.body);
    if (e) return res.status(400).json({ erro: e });
    Object.assign(req.tarefa, { titulo: req.body.titulo.trim(), concluida: req.body.concluida ?? false });
    res.json(req.tarefa);
  });

  app.delete('/tarefas/:id', buscar, (req, res) => {
    tarefas.delete(req.tarefa.id);
    res.status(204).end();
  });

  app.use((_req, res) => res.status(404).json({ erro: 'Rota não encontrada' }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    const status = err.type === 'entity.parse.failed' ? 400 : err.status || 500;
    res.status(status).json({ erro: status === 500 ? 'Erro interno' : 'JSON inválido' });
  });
  return app;
}

module.exports = { criarApp };
