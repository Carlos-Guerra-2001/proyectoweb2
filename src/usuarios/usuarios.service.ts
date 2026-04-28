import { Injectable } from '@nestjs/common';

@Injectable()
export class UsuariosService {

    create( creador_usuarios: CreateUserDto) { 
        // Usamos creador_usuarios que es el nombre del parámetro definido arriba
        const nuevoUsuario = {
            id: Date.now(),
            ...CreateUserDto
        };

        return nuevoUsuario;

        
    }   

}
