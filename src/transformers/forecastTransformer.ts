import type {
    ForecastDay,
    ForecastRequest,
    ForecastResponse,
    OpenMeteoForecastResponse,
} from "../types/weather";

const WEATHER_CODE_MAP: Readonly<Record<number, string>> = Object.freeze({
    0: "Céu limpo",
    1: "Predominantemente limpo",
    2: "Parcialmente nublado",
    3: "Nublado",
    45: "Nevoeiro",
    48: "Nevoeiro com geada",
    51: "Garoa leve",
    53: "Garoa moderada",
    55: "Garoa intensa",
    56: "Garoa congelante leve",
    57: "Garoa congelante intensa",
    61: "Chuva fraca",
    63: "Chuva moderada",
    65: "Chuva forte",
    66: "Chuva congelante leve",
    67: "Chuva congelante forte",
    71: "Neve fraca",
    73: "Neve moderada",
    75: "Neve forte",
    77: "Granizo",
    80: "Pancadas de chuva fracas",
    81: "Pancadas de chuva moderadas",
    82: "Pancadas de chuva fortes",
    85: "Pancadas de neve fracas",
    86: "Pancadas de neve fortes",
    95: "Trovoada",
    96: "Trovoada com granizo leve",
    99: "Trovoada com granizo forte",
});

const toWeatherDescription = (weatherCode: number): string =>
    WEATHER_CODE_MAP[weatherCode] ?? "Condição desconhecida";

const toForecastDay = (
    request: ForecastRequest,
    upstream: OpenMeteoForecastResponse,
): ForecastDay => {
    const index = upstream.daily.time.findIndex((day) => day === request.date);

    if (index < 0) {
        throw new Error(`A data ${request.date} não está disponível na API externa.`);
    }

    const weatherCode = upstream.daily.weathercode[index];
    const temperatureMax = upstream.daily.temperature_2m_max[index];
    const temperatureMin = upstream.daily.temperature_2m_min[index];

    if (
        weatherCode === undefined ||
        temperatureMax === undefined ||
        temperatureMin === undefined
    ) {
        throw new Error("Resposta da API de clima está incompleta para o dia solicitado.");
    }

    return Object.freeze({
        date: request.date,
        weatherCode,
        weatherDescription: toWeatherDescription(weatherCode),
        temperatureMaxC: temperatureMax,
        temperatureMinC: temperatureMin,
    });
};

export const toForecastResponse = (
    request: ForecastRequest,
    upstream: OpenMeteoForecastResponse,
): ForecastResponse =>
    Object.freeze({
        source: "open-meteo",
        location: request.location,
        coordinates: Object.freeze({
            latitude: upstream.latitude,
            longitude: upstream.longitude,
        }),
        timezone: upstream.timezone,
        forecast: toForecastDay(request, upstream),
    });
