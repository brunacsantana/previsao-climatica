import { Hono } from "hono";

import { getDailyForecast } from "../services/weatherService";
import type { EnvBindings, ForecastRequest } from "../types/weather";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const toNumber = (value: string | undefined): number | null => {
    if (!value) {
        return null;
    }

    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : null;
};

const todayISODate = (): string => new Date().toISOString().slice(0, 10);

const buildRequest = (
    query: Record<string, string | undefined>,
    env: EnvBindings,
): ForecastRequest | { error: string } => {
    const latitude = toNumber(query.lat) ?? toNumber(env.DEFAULT_LATITUDE);
    const longitude = toNumber(query.lon) ?? toNumber(env.DEFAULT_LONGITUDE);

    if (latitude === null || longitude === null) {
        return { error: "Latitude/longitude inválidas nos parâmetros ou no ambiente." };
    }

    const date = query.date ?? todayISODate();
    if (!DATE_PATTERN.test(date)) {
        return { error: "Parâmetro 'date' deve estar no formato YYYY-MM-DD." };
    }

    const location =
        query.location ?? `${env.DEFAULT_CITY}, ${env.DEFAULT_COUNTRY}`;

    return Object.freeze({
        date,
        latitude,
        longitude,
        location,
    });
};

export const weatherRoutes = new Hono<{ Bindings: EnvBindings }>();

weatherRoutes.get("/weather", async (c) => {
    const query = {
        date: c.req.query("date"),
        lat: c.req.query("lat"),
        lon: c.req.query("lon"),
        location: c.req.query("location"),
    };

    const request = buildRequest(query, c.env);

    if ("error" in request) {
        return c.json({ error: request.error }, 400);
    }

    try {
        const forecast = await getDailyForecast(request);
        return c.json(forecast, 200);
    } catch (error) {
        const message = error instanceof Error ? error.message : "Erro interno.";
        return c.json({ error: message }, 502);
    }
});
