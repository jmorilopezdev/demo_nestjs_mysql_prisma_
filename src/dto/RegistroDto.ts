import { IsEmail, IsNotEmpty } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class RegistroDto{

    @ApiProperty({ description: 'Nombre', example: 'Juan' })
    @IsNotEmpty({message: "El nombre es obligatorio"})
    nombre:string;

    @ApiProperty({ description: 'Correo de Login', example: 'ejemplo@correo.com' })
    @IsNotEmpty({message: "El Correo de Login es obligatorio"})
    @IsEmail({}, {message: "El correo no es valido"})
    correo:string;

    @ApiProperty({ description: 'Password de Login', example: 'clave...' })
    @IsNotEmpty({message: "El Password es obligatorio"})
    password:string;
}