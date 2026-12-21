# API de Tarefas com Swagger

API REST em Node.js + Express com CRUD de tarefas, validação de entrada, tratamento de erros e documentação OpenAPI 3 interativa (Swagger UI).

## Rodar

```bash
npm install
npm start        # http://localhost:3000/docs
npm test
```

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | /health | Status da API |
| GET | /docs | Swagger UI |
| GET | /openapi.json | Especificação OpenAPI |
| GET | /tarefas?concluida=true | Lista (filtro opcional) |
| POST | /tarefas | Cria |
| GET | /tarefas/:id | Busca |
| PUT | /tarefas/:id | Atualiza |
| DELETE | /tarefas/:id | Remove |

Os dados ficam em memória (projeto de demonstração) e reiniciam quando o servidor reinicia.

## Deploy

O `render.yaml` permite publicar no Render: New > Blueprint > selecionar este repositório.
