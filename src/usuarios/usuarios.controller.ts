import { Body, Controller, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service'; // Se importa el servicio
import { CreateUserDto } from './dto/creador_usuario'; // Se importa el DTO (ojo: sin .ts)

@Controller('usuarios')
export class UsuariosController {
    
    // El constructor debe ser del Controlador, NO de una clase interna
    constructor(private readonly usuariosService: UsuariosService) {}

    @Post("/create")
    create(@Body() nuevoUsuario: CreateUserDto) { 
        const usuarioConId = {
            id: Date.now(),
            ...nuevoUsuario 
        };
        return usuarioConId;
    }
}