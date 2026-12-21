const tarefa = {
  type: 'object',
  properties: {
    id: { type: 'integer', example: 1 },
    titulo: { type: 'string', example: 'Revisar proposta do cliente' },
    concluida: { type: 'boolean', example: false },
    criadaEm: { type: 'string', format: 'date-time' },
  },
};
const entrada = {
  type: 'object',
  required: ['titulo'],
  properties: {
    titulo: { type: 'string', minLength: 1, maxLength: 200 },
    concluida: { type: 'boolean' },
  },
};
const erro = { type: 'object', properties: { erro: { type: 'string' } } };
const idParam = { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } };
const resp = (d, s) => ({ description: d, ...(s && { content: { 'application/json': { schema: s } } }) });
const ref = (n) => ({ $ref: `#/components/schemas/${n}` });
const body = { required: true, content: { 'application/json': { schema: ref('TarefaEntrada') } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'API de Tarefas', version: '1.0.0', description: 'API REST de exemplo com CRUD de tarefas, validação e documentação OpenAPI.' },
  paths: {
    '/health': { get: { tags: ['Sistema'], summary: 'Verifica se a API está no ar', responses: { 200: resp('OK') } } },
    '/tarefas': {
      get: {
        tags: ['Tarefas'], summary: 'Lista tarefas',
        parameters: [{ name: 'concluida', in: 'query', schema: { type: 'boolean' }, description: 'Filtra por status' }],
        responses: { 200: resp('Lista de tarefas', { type: 'array', items: ref('Tarefa') }) },
      },
      post: { tags: ['Tarefas'], summary: 'Cria tarefa', requestBody: body, responses: { 201: resp('Criada', ref('Tarefa')), 400: resp('Dados inválidos', ref('Erro')) } },
    },
    '/tarefas/{id}': {
      parameters: [idParam],
      get: { tags: ['Tarefas'], summary: 'Busca tarefa', responses: { 200: resp('Tarefa', ref('Tarefa')), 404: resp('Não encontrada', ref('Erro')) } },
      put: { tags: ['Tarefas'], summary: 'Atualiza tarefa', requestBody: body, responses: { 200: resp('Atualizada', ref('Tarefa')), 400: resp('Dados inválidos', ref('Erro')), 404: resp('Não encontrada', ref('Erro')) } },
      delete: { tags: ['Tarefas'], summary: 'Remove tarefa', responses: { 204: resp('Removida'), 404: resp('Não encontrada', ref('Erro')) } },
    },
  },
  components: { schemas: { Tarefa: tarefa, TarefaEntrada: entrada, Erro: erro } },
};
