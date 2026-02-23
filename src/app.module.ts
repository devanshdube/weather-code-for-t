import { Module } from '@nestjs/common'
import { TypeOrmModule } from "@nestjs/typeorm";
import { WeatherModule } from './weather/weather.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { CityWeather } from './entities/city-weather.entity';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'mysql',
            host: 'localhost',
            port: 3306,
            username: 'root',
            password: '',
            database: ' interview',
            entities: [__dirname + '/*/.entity{.ts, .js}'],
            // autoLoadEntities: true,
            synchronize: true,
            logging: true
        }),
    ],
})

export class AppModule {}


