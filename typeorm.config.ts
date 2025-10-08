import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './src/entities/user.entity';
import { Empreendimento } from './src/entities/empreendimento.entity';
import { Unidade } from './src/entities/unidade.entity';
import { Favorito } from './src/entities/favorito.entity';

export default new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3307', 10),
  username: process.env.DB_USERNAME || 'admin',
  password: process.env.DB_PASSWORD || 'admin',
  database: process.env.DB_DATABASE || 'housing_analist',
  entities: [User, Empreendimento, Unidade, Favorito],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
