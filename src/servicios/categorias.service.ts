import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import slugify from 'slugify';
import { CategoriaDto } from 'src/dto/CategoriaDto';

@Injectable()
export class CategoriasService {
        
    private prisma: any;
    
    constructor(){
        this.prisma = new PrismaClient();
    }

    async getAll(){
        return await this.prisma.categoria.findMany({
            orderBy: { id: 'desc' }
        });
    }

    async getById(id:any){
        let resultado = await this.prisma.categoria.findFirst({
            where: { id: Number(id) }
        });

       if(!resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la categoria"}, HttpStatus.BAD_REQUEST,{cause: { name: 'CategoriaNoEncontrada', message: 'No se encontro la categoria' }});
       }
       
       return resultado;
    }

    async create(categoria:CategoriaDto){

       let resultado = await this.prisma.categoria.findFirst({
            where: { nombre: categoria.nombre }
        });

        if(resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "Categoria ya existe"}, HttpStatus.BAD_REQUEST,{cause: { name: 'CategoriaDuplicada', message: 'Categoria ya existe"' }});
        }
    
        await this.prisma.categoria.create({
            data: {
                nombre: categoria.nombre,
                slug: slugify(categoria.nombre, { lower: true })
            }
        });

        return {estado: HttpStatus.CREATED, mensaje: "Categoria creada correctamente"};
    }

    async update(id:any, categoria:CategoriaDto){

        let resultado = await this.prisma.categoria.findFirst({
            where: { id: Number(id) }
        });

        if(!resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la categoria"}, HttpStatus.BAD_REQUEST,{cause: { name: 'CategoriaNoEncontrada', message: 'No se encontro la categoria' }});
        }

        await this.prisma.categoria.update({
            where: { id: Number(id) },
            data: { 
                nombre: categoria.nombre,
                slug: slugify(categoria.nombre, { lower: true })
             }
        }); 

        return {estado: HttpStatus.NO_CONTENT, mensaje: "Categoria actualizada correctamente"};
    }

    async deleteById(id:any){

        let resultado = await this.prisma.categoria.findFirst({
            where: { id: Number(id) }
        });

        if(!resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la categoria"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'CategoriaNoEncontrada', message: 'No se encontro la categoria' }});
        }

        let recetasPorCategoria = await this.prisma.receta.findMany({
            where: { categoria_id: Number(id) }
        });

        if(recetasPorCategoria.length > 0){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se puede eliminar Categoria, tiene una receta asociada"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'CategoriaConRecetaAsociada', message: 'No se puede eliminar Categoria, tiene una receta asociada' }});
        }

        await this.prisma.categoria.delete({
            where: { id: Number(id) }
        }); 

        return {estado: HttpStatus.NO_CONTENT, mensaje: "Categoria eliminada correctamente"};
    }
}
