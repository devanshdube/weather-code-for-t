import { HttpService } from '@nestjs/axios';
import { HttpServer, Injectable } from '@nestjs/common';

@Injectable()
export class WeatherService {
    constructor (private http: HttpService) {}

    async getWeather(city: string){
        const response = await this.http.axiosRef.get(`http://api.openweathermap.org/data/2.5/forecast?id=524901&appid=${process.env.API_KEY}`, 
            {
                params:{
                    q: city,
                    appid: process.env.API_KEY,
                    units: 'metric',
                },
            },
        );

        return response.data;
    }
}
