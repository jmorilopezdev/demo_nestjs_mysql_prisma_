import { Body, Controller, Delete, FileTypeValidator, Get, HttpCode, HttpStatus, MaxFileSizeValidator, Param, ParseFilePipe, Post, Put, Query, Req, Search, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import type { Request } from 'express';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RecetaDto } from 'src/dto/RecetaDto';
import { RecetasService } from 'src/servicios/recetas.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from 'multer';
import { JwtAuthGuard } from 'src/guard/jwt-auth/jwt-auth.guard';

@ApiTags('Recetas')
@Controller('recetas')
export class RecetasController {

    constructor(private recetasService:RecetasService){}

    @Get()
    @ApiOperation({ summary: 'Lista todas las recetas.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Lista todas las recetas.' })
    async getAll(@Req() request: Request, @Query() queryParams){

        let filters = {
            categoria_id: queryParams.categoria_id,
            search: queryParams.search
        };

        let recetasData =  await this.recetasService.getAll(filters);

        let recetas = Array();

        recetasData.forEach(receta => {
            recetas.push(
                {
                    id:receta.id,
                    nombre:receta.nombre,
                    slug:receta.slug,
                    tiempo:receta.tiempo,
                    descripcion:receta.descripcion,
                    fecha: receta.fecha.toLocaleDateString('es-PE'),
                    foto: `${request.protocol}://${request.get('Host')}/uploads/recetas/${receta.foto}`,
                    categoria_id:receta.categoria.id,
                    categoria: receta.categoria.nombre,
                    usuario_id:receta.usuario.id,
                    usuario: receta.usuario.nombre
                }
            )
        });

        return recetas;
    }

    
    @Get("home")
    @ApiOperation({ summary: 'Lista 3 ultimas las recetas.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Lista 3 ultimas las recetas.' })
    async getAllHome(@Req() request: Request){

        let recetasData =  await this.recetasService.getAllHome();

        let recetas = Array();

        recetasData.forEach(receta => {
            recetas.push(
                {
                    id:receta.id,
                    nombre:receta.nombre,
                    slug:receta.slug,
                    tiempo:receta.tiempo,
                    descripcion:receta.descripcion,
                    fecha: receta.fecha.toLocaleDateString('es-PE'),
                    foto: `${request.protocol}://${request.get('Host')}/uploads/recetas/${receta.foto}`,
                    categoria_id:receta.categoria.id,
                    categoria: receta.categoria.nombre,
                    usuario_id:receta.usuario.id,
                    usuario: receta.usuario.nombre
                }
            )
        });

        return recetas;
    }

    @Get(':id')
    @ApiOperation({ summary: 'Obtiene receta por Id.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Obtiene receta por Id.' })
    @ApiParam({ name: 'id', description: 'ID de receta', type: String })
    async getById(@Param() params, @Req() request: Request){

        let receta = await this.recetasService.getById(parseInt(params.id));

        return {
            id:receta.id,
            nombre:receta.nombre,
            slug:receta.slug,
            tiempo:receta.tiempo,
            descripcion:receta.descripcion,
            fecha: receta.fecha.toLocaleDateString('es-PE'),
            foto: `${request.protocol}://${request.get('Host')}/uploads/recetas/${receta.foto}`,
            categoria_id:receta.categoria.id,
            categoria: receta.categoria.nombre,
            usuario_id:receta.usuario.id,
            usuario: receta.usuario.nombre
        }
    }

    @UseGuards(JwtAuthGuard)
    @Get('panel/:id')
    @ApiOperation({ summary: 'Obtiene recetas por el id de usuario.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Obtiene recetas por el id de usuario.' })
    @ApiParam({ name: 'id', description: 'Usuario Id', type: String })
    async getByUsuarioId(@Param() params, @Req() request: Request){

        let recetasData =  await this.recetasService.getByUsuarioId(params.id);

        let recetas = Array();

        recetasData.forEach(receta => {
            recetas.push(
                {
                    id:receta.id,
                    nombre:receta.nombre,
                    slug:receta.slug,
                    tiempo:receta.tiempo,
                    descripcion:receta.descripcion,
                    fecha: receta.fecha.toLocaleDateString('es-PE'),
                    foto: `${request.protocol}://${request.get('Host')}/uploads/recetas/${receta.foto}`,
                    categoria_id:receta.categoria.id,
                    categoria: receta.categoria.nombre,
                    usuario_id:receta.usuario.id,
                    usuario: receta.usuario.nombre
                }
            )
        });

        return recetas;
    }


    @UseGuards(JwtAuthGuard)
    @Post()
    @UseInterceptors(
        FileInterceptor('file',{ storage: diskStorage({
            destination: './assets/uploads/recetas',
            filename:(req, file, callback) => {
                    callback(null, `${Date.now()}${extname(file.originalname)}`);
                }
            })
        }
        ),
    )
    @ApiOperation({ summary: 'Crea una nueva receta.' })
    @ApiResponse({ status: HttpStatus.CREATED, description: 'Crea una nueva receta.' })
    create(
        @UploadedFile(
            new ParseFilePipe({
                validators : 
                [
                    new FileTypeValidator({ fileType: 'image/(jpeg|png|gif|webp)',  skipMagicNumbersValidation: true}),
                    new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 4 })  
                ]
        })
        ) file: Express.Multer.File
        ,@Body() receta:RecetaDto){

        return this.recetasService.create(receta,file.filename);
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    update(@Param() params, @Body() receta:RecetaDto){
        return this.recetasService.update(parseInt(params.id), receta);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    deleteById(@Param() params){
        return this.recetasService.deleteById(parseInt(params.id));
    }

    @UseGuards(JwtAuthGuard)
    @Put('photo/:id')
    @UseInterceptors(
        FileInterceptor('file',{ storage: diskStorage({
            destination: './assets/uploads/recetas',
            filename:(req, file, callback) => {
                    callback(null, `${Date.now()}${extname(file.originalname)}`);
                }
            })
        }
        ),
    )
    updatePhotoFile(@Param() params, 
    @UploadedFile(
        new ParseFilePipe({
            validators : 
            [
                new FileTypeValidator({ fileType: 'image/(jpeg|png|gif|webp)',  skipMagicNumbersValidation: true}),
                new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 4 })  
            ]
    })
    ) file: Express.Multer.File){
        return this.recetasService.updatePhotoFile(parseInt(params.id), file.filename);
    }

}
