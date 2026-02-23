import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class CityWeather{
    
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    city!: string;

    @Column('float')
    temperature!: number;
    
    @Column('float')
    minTemp!: number;

    @Column('float')
    maxTemp!: number;

    @Column({type: 'datetime', default: ()=> 'CURRENT_TIMESTAMP'})
    recordedAt!: Date;
}