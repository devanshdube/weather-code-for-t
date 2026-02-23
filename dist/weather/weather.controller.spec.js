"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const weather_controller_1 = require("./weather.controller");
describe('WeatherController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [weather_controller_1.WeatherController],
        }).compile();
        controller = module.get(weather_controller_1.WeatherController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
