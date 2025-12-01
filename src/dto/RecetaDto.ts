import { IsNotEmpty } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class RecetaDto{

    @ApiProperty({ description: 'Nombre de Receta', example: 'Guiso de Pollo' })
    @IsNotEmpty({message: "El nombre es obligatorio"})
    nombre:string;

    @ApiProperty({ description: 'Tiempo de preparacion', example: '2 horas' })
    @IsNotEmpty({message: "El tiempo es obligatorio"})
    tiempo:string;

    @ApiProperty({ description: 'Descripcion de receta', example: 'El guiso se prepara...' })
    @IsNotEmpty({message: "La descripcion es obligatoria"})
    descripcion:string;

    @ApiProperty({ description: 'Categoria de receta', example: '1' })
    @IsNotEmpty({message: "La descripcion es obligatoria"})
    categoria_id:string;

    @ApiProperty({ description: 'Usuario relacionado a receta', example: '1' })
    usuario_id:string;
}
 