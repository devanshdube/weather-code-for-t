"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const weather_service_1 = require("./weather.service");
describe('WeatherService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [weather_service_1.WeatherService],
        }).compile();
        service = module.get(weather_service_1.WeatherService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
