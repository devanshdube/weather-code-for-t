import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
    constructor(private readonly AnalyticsService: AnalyticsService) { }

    @Post('cities')
    async getCitiesAnalytics(@Body() body: { cities: string[] }) {
        return this.AnalyticsService.processCities(body.cities)
    }

    @Get('city/:name')
    async getSingleCity(@Param('name') name: string) {
        return this.AnalyticsService.getSingleCity(name);
    }

}







