import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WeatherService } from './weather.service';
import { WeatherController } from './weather.controller';
import { CityWeather  } from '../entities/city-weather.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CityWeather])],
  providers: [WeatherService],
  controllers: [WeatherController]
})
export class WeatherModule {}
