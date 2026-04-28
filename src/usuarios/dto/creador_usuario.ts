import { IsNotEmpty, IsString } from "class-validator";
//se crea esta clase para la seguridad de los datos 
export class createUserDto
{ //se debe poner los decoradores por propuedad
    @IsString()
    @IsNotEmpty()
    nombre : string;

    @IsString()
    @IsNotEmpty()
    apellido : string;
}