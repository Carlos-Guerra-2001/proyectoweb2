import { Module } from '@nestjs/common';
import { UsuariosController } from './usuarios.controller';

@Module({
  controllers: [UsuariosController] // el controler crea rutas dentro de mi saplicaion 
})
export class UsuariosModule {}
