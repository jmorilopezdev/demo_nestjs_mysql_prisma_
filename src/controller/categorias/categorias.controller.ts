import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { CategoriaDto } from 'src/dto/CategoriaDto';
import { CategoriasService } from 'src/servicios/categorias.service';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('Categorias')
@Controller('categorias')
export class CategoriasController {

    constructor(private categoriaService:CategoriasService){}

    @Get()
    @ApiOperation({ summary: 'Lista todas las categorias.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Lista todas las categorias.' })
    getAll(){
        return this.categoriaService.getAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Obtiene categoria por Id.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Obtiene categoria por Id.' })
    @ApiParam({ name: 'id', description: 'ID de Categoria', type: String })
    getById(@Param() params){
        return this.categoriaService.getById(parseInt(params.id));
    }

    @Post()
    create(@Body() categoria:CategoriaDto){
        return this.categoriaService.create(categoria);
    }

    @Put(':id')
    update(@Param() params, @Body() categoria:CategoriaDto){
        return this.categoriaService.update(parseInt(params.id), categoria);
    }

    @Delete(':id')
    deleteById(@Param() params){
        return this.categoriaService.deleteById(parseInt(params.id));
    }
}
