import { toForecastResponse } from "../transformers/forecastTransformer";
import type {
    ForecastRequest,
    ForecastResponse,
    OpenMeteoForecastResponse,
} from "../types/weather";

const OPEN_METEO_FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

const isOpenMeteoForecastResponse = (
    value: unknown,
): value is OpenMeteoForecastResponse => {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const candidate = value as Partial<OpenMeteoForecastResponse>;

    return (
        typeof candidate.latitude === "number" &&
        typeof candidate.longitude === "number" &&
        typeof candidate.timezone === "string" &&
        typeof candidate.daily === "object" &&
        candidate.daily !== null &&
        Array.isArray(candidate.daily.time) &&
        Array.isArray(candidate.daily.weathercode) &&
        Array.isArray(candidate.daily.temperature_2m_max) &&
        Array.isArray(candidate.daily.temperature_2m_min)
    );
};

const buildForecastURL = (request: ForecastRequest): string => {
    const params = new URLSearchParams({
        latitude: request.latitude.toString(),
        longitude: request.longitude.toString(),
        timezone: "auto",
        daily: "weathercode,temperature_2m_max,temperature_2m_min",
        start_date: request.date,
        end_date: request.date,
    });

    return `${OPEN_METEO_FORECAST_URL}?${params.toString()}`;
};

export const getDailyForecast = async (
    request: ForecastRequest,
): Promise<ForecastResponse> => {
    const response = await fetch(buildForecastURL(request));

    if (!response.ok) {
        throw new Error(
            `Falha ao consultar Open-Meteo: ${response.status} ${response.statusText}`,
        );
    }

    const payload: unknown = await response.json();

    if (!isOpenMeteoForecastResponse(payload)) {
        throw new Error("Resposta inválida da Open-Meteo.");
    }

    return toForecastResponse(request, payload);
};
