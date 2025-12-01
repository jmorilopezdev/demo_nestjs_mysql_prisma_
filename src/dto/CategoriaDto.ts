import { IsNotEmpty } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CategoriaDto{

    @ApiProperty({ description: 'Nombre de Categoria', example: 'Guisos' })
    @IsNotEmpty({message: "El nombre de la categoria es obligatorio"})
    nombre:string;
}