# API de Tarefas com Swagger

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0-6BA539?logo=openapiinitiative&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)

API REST de tarefas em Node.js e Express, documentada com Swagger (OpenAPI 3), com testes automatizados e deploy no Render.

**No ar:** [api-tarefas-swagger.onrender.com/docs](https://api-tarefas-swagger.onrender.com/docs) (plano grátis do Render: a primeira requisição pode levar uns 50 segundos).

## Sobre o projeto

A API tem um CRUD completo de tarefas: dá para criar, listar (com filtro por status), buscar, atualizar e remover. Toda entrada é validada, e os erros voltam em JSON com o código HTTP certo (400, 404 e 500).

A documentação é interativa e fica em `/docs`, feita com Swagger UI sobre uma especificação OpenAPI 3, que também pode ser baixada em `/openapi.json`. Dá para testar cada rota direto no navegador.

O projeto tem testes automatizados com o test runner nativo do Node e o Supertest, uma rota `/health` para monitoramento e um `render.yaml` que publica a API no Render com um clique.

## Tecnologias

- **Node.js** e **Express**: servidor e rotas
- **Swagger UI** e **OpenAPI 3**: documentação interativa
- **node:test** e **Supertest**: testes automatizados
- **Render**: hospedagem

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
