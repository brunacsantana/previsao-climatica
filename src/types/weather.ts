export interface EnvBindings {
    DEFAULT_LATITUDE: string;
    DEFAULT_LONGITUDE: string;
    DEFAULT_CITY: string;
    DEFAULT_COUNTRY: string;
}

export interface ForecastRequest {
    readonly date: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly location: string;
}

export interface OpenMeteoDailyForecast {
    readonly time: string[];
    readonly weathercode: number[];
    readonly temperature_2m_max: number[];
    readonly temperature_2m_min: number[];
}

export interface OpenMeteoForecastResponse {
    readonly latitude: number;
    readonly longitude: number;
    readonly timezone: string;
    readonly daily: OpenMeteoDailyForecast;
}

export interface ForecastDay {
    readonly date: string;
    readonly weatherCode: number;
    readonly weatherDescription: string;
    readonly temperatureMaxC: number;
    readonly temperatureMinC: number;
}

export interface ForecastResponse {
    readonly source: "open-meteo";
    readonly location: string;
    readonly coordinates: {
        readonly latitude: number;
        readonly longitude: number;
    };
    readonly timezone: string;
    readonly forecast: ForecastDay;
}
