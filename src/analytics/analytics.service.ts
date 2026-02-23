import { Injectable } from '@nestjs/common';
import { WeatherService } from '../weather/weather.service';

@Injectable()
export class AnalyticsService {
    constructor(private readonly weatherService: WeatherService) { }

    async processCities(cities: string[]) {
        const weatherData = await Promise.all(
            cities.map(city => this.weatherService.getWeather(city))
        );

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

    async getSingleCity(city: string) {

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
}
