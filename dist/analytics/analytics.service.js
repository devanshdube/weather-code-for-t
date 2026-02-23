"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const weather_service_1 = require("../weather/weather.service");
let AnalyticsService = class AnalyticsService {
    constructor(weatherService) {
        this.weatherService = weatherService;
    }
    async processCities(cities) {
        const weatherData = await Promise.all(cities.map(city => this.weatherService.getWeather(city)));
        const temps = weatherData.map(data => ({
            city: data.name,
            temp: data.main.temp
        }));
        const averageTemperature = temps.reduce((sum, t) => sum + t.temp, 0) / temps.length;
        const highestTemperature = temps.reduce((a, b) => a.temp > b.temp ? a : b);
        const lowestTemperature = temps.reduce((a, b) => a.temp < b.temp ? a : b);
        const hotCities = temps.filter(t => t.temp > 35).map(t => t.city);
        return {
            averageTemperature,
            highestTemperature,
            lowestTemperature,
            hotCities
        };
    }
    async getSingleCity(city) {
        const data = await this.weatherService.getWeather(city);
        const currentTemp = data.main.temp;
        const minTemp = data.main.temp_min;
        const maxTemp = data.main.temp_max;
        let warning = null;
        if (currentTemp > 35) {
            warning = "Heatwave Alert";
        }
        return {
            city,
            currentTemperature: currentTemp,
            minTemp,
            maxTemp,
            warning,
        };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [weather_service_1.WeatherService])
], AnalyticsService);
