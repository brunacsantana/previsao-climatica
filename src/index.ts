import { Hono } from "hono";

import { weatherRoutes } from "./routes/weather";
import type { EnvBindings } from "./types/weather";

const app = new Hono<{ Bindings: EnvBindings }>();

const openApiDocument = Object.freeze({
    openapi: "3.0.3",
    info: {
        title: "Weather API",
        version: "1.0.0",
        description: "API intermediária para previsão climática diária usando Open-Meteo.",
    },
    servers: [{ url: "/" }],
    paths: {
        "/weather": {
            get: {
                summary: "Retorna previsão climática diária",
                parameters: [
                    {
                        name: "date",
                        in: "query",
                        required: false,
                        schema: { type: "string", example: "2026-04-06" },
                        description: "Data no formato YYYY-MM-DD",
                    },
                    {
                        name: "lat",
                        in: "query",
                        required: false,
                        schema: { type: "number", example: -23.5505 },
                        description: "Latitude",
                    },
                    {
                        name: "lon",
                        in: "query",
                        required: false,
                        schema: { type: "number", example: -46.6333 },
                        description: "Longitude",
                    },
                    {
                        name: "location",
                        in: "query",
                        required: false,
                        schema: { type: "string", example: "Sao Paulo" },
                        description: "Nome da localidade exibido na resposta",
                    },
                ],
                responses: {
                    "200": {
                        description: "Previsão retornada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        source: { type: "string", example: "open-meteo" },
                                        location: { type: "string", example: "Sao Paulo" },
                                        coordinates: {
                                            type: "object",
                                            properties: {
                                                latitude: { type: "number", example: -23.5505 },
                                                longitude: { type: "number", example: -46.6333 },
                                            },
                                        },
                                        timezone: { type: "string", example: "America/Sao_Paulo" },
                                        forecast: {
                                            type: "object",
                                            properties: {
                                                date: { type: "string", example: "2026-04-06" },
                                                weatherCode: { type: "number", example: 3 },
                                                weatherDescription: { type: "string", example: "Nublado" },
                                                temperatureMaxC: { type: "number", example: 28.7 },
                                                temperatureMinC: { type: "number", example: 20.2 },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    "400": { description: "Parâmetros inválidos" },
                    "502": { description: "Falha ao consultar API externa" },
                },
            },
        },
    },
});

const swaggerHtml = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Weather API Docs</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: '/openapi.json',
        dom_id: '#swagger-ui',
      });
    </script>
  </body>
</html>`;

app.get("/", (c) =>
    c.json({
        service: "weather-api",
        status: "ok",
        docs: "/docs",
        openapi: "/openapi.json",
        endpoints: ["GET /weather?date=YYYY-MM-DD&lat=-23.55&lon=-46.63&location=Sao%20Paulo"],
    }),
);

app.get("/openapi.json", (c) => c.json(openApiDocument));

app.get("/docs", (c) =>
    c.html(swaggerHtml),
);

app.route("/", weatherRoutes);

export default app;
