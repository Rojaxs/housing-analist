import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { EmpreendimentosModule } from './modules/empreendimentos/empreendimentos.module';
import { UnidadesModule } from './modules/unidades/unidades.module';
import { FavoritosModule } from './modules/favoritos/favoritos.module';
import { RelatoriosModule } from './modules/relatorios/relatorios.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT!,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: process.env.DB_SYNCHRONIZE === 'true',
      dropSchema: process.env.DB_DROP_SCHEMA === 'true',
      logging: process.env.DB_LOGGING === 'true',
    }),
    UsersModule,
    AuthModule,
    EmpreendimentosModule,
    UnidadesModule,
    FavoritosModule,
    RelatoriosModule,
  ],
})
export class AppModule {}
