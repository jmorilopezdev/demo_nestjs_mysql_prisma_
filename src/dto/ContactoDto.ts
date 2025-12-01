import { IsEmail, IsNotEmpty } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class ContactoDto{

    @ApiProperty({ description: 'Nombre de Contacto', example: 'Juan' })
    @IsNotEmpty({message: "El nombre de la Contacto es obligatorio"})
    nombre:string;

    @ApiProperty({ description: 'Correo de Contacto', example: 'ejemplo@correo.com' })
    @IsNotEmpty({message: "El Correo de Contacto es obligatorio"})
    @IsEmail({}, {message: "El correo no es valido"})
    correo:string;

    @ApiProperty({ description: 'Telefono de Contacto', example: '12345695' })
    @IsNotEmpty({message: "El Telefono de Contacto es obligatorio"})
    telefono:string;

    @ApiProperty({ description: 'Mensaje de Contacto', example: 'Ingrese el mensaje..' })
    @IsNotEmpty({message: "El Mensaje de Contacto es obligatorio"})
    mensaje:string;
}