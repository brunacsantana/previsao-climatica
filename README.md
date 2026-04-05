# Weather API

API intermediária em **TypeScript** rodando em **Cloudflare Workers** (com Hono) para consultar previsão diária via Open-Meteo.

## Requisitos

- Node.js 18+
- npm

## Como executar localmente

1. Instale as dependências:

```bash
npm install
```

2. Rode em modo de desenvolvimento:

```bash
npm run dev
```

A API ficará disponível no host/porta exibido pelo Wrangler (ex.: `http://localhost:8787` ou outra porta aleatória).

## Documentação Swagger

Com o servidor em execução, abra no navegador:

- `/docs` para Swagger UI (execução interativa)
- `/openapi.json` para especificação OpenAPI

Exemplo com host local:

- `http://localhost:8787/docs`

## Endpoint principal

### `GET /weather`

Parâmetros de query (todos opcionais):

- `date`: data no formato `YYYY-MM-DD`
- `lat`: latitude
- `lon`: longitude
- `location`: texto de localização exibido na resposta

Se não enviar parâmetros, a API usa os valores padrão definidos em `wrangler.toml`.

### Exemplo de chamada

```bash
curl "http://localhost:8787/weather?date=2026-04-06&lat=-23.5505&lon=-46.6333&location=Sao%20Paulo"
```

## Verificação de tipos

```bash
npm run type-check
```

## Deploy

```bash
npm run deploy
```
