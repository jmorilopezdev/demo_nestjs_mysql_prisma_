import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import slugify from 'slugify';
import { RecetaDto } from 'src/dto/RecetaDto';
import * as fs from 'fs';

@Injectable()
export class RecetasService {

    private prisma: any;
    
    constructor(){
        this.prisma = new PrismaClient();
    }

    async getAll(filters?:any){
        
        let categoria_id = filters?.categoria_id || null;
        let search = filters?.search || null;

        if(categoria_id !== null){
            
            let categoria = await this.prisma.categoria.findFirst({
                where: { id: Number(categoria_id) }
            });

            if(!categoria){
                throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la categoria"}, HttpStatus.BAD_REQUEST,{cause: { name: 'CategoriaNoEncontrada', message: 'No se encontro la categoria' }});
            }
        }

        return await this.prisma.receta.findMany({
            orderBy: { id: 'desc' },
            where:{
                categoria_id: categoria_id ? Number(categoria_id) : undefined,
                nombre: search ? { contains: search } : undefined
            },
            select:{
                id:true,
                nombre:true,
                slug:true,
                tiempo:true,
                descripcion:true,
                foto:true,
                categoria:true,
                fecha:true,
                usuario:true
            }
        });
    }

    async getAllHome(){
        return await this.prisma.receta.findMany({
            orderBy: { id: 'desc' },
            select:{
                id:true,
                nombre:true,
                slug:true,
                tiempo:true,
                descripcion:true,
                foto:true,
                categoria:true,
                fecha:true,
                usuario:true
            },
            skip: 0,
            take: 3
        });
    }

    async getById(id:any){
        let resultado = await this.prisma.receta.findFirst({
            where: { id: Number(id) },
            select:{
                id:true,
                nombre:true,
                slug:true,
                tiempo:true,
                descripcion:true,
                foto:true,
                categoria:true,
                fecha:true,
                usuario:true
            }
        });

        if(!resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la Receta"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'RecetaNoEncontrada', message: 'No se encontro la Receta' }});
        }
        
        return resultado;
    }

    async getByUsuarioId(usuario_id:any){        

        return await this.prisma.receta.findMany({
            orderBy: { id: 'desc' },
            where:{
                usuario_id: Number(usuario_id) 
            },
            select:{
                id:true,
                nombre:true,
                slug:true,
                tiempo:true,
                descripcion:true,
                foto:true,
                categoria:true,
                fecha:true,
                usuario:true
            }
        });
    }

    async create(receta:RecetaDto, foto: any){
        
        let categoria = await this.prisma.categoria.findFirst({
            where: { id: Number(receta.categoria_id) }
        });

        if(!categoria){
            fs.unlink(`./assets/uploads/recetas/${foto}`, ()=> {});

            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la categoria"}, HttpStatus.BAD_REQUEST,{cause: { name: 'CategoriaNoEncontrada', message: 'No se encontro la categoria' }});
        }

        let resultado = await this.prisma.receta.findFirst({
            where: { nombre: receta.nombre }
        });

        if(resultado){

            fs.unlink(`./assets/uploads/recetas/${foto}`, ()=> {});

            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "Receta ya existe"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'RecetaDuplicada', message: 'Receta ya existe"' }});
        }
    
        await this.prisma.receta.create({
            data: {
                nombre: receta.nombre,
                slug: slugify(receta.nombre, { lower: true }),
                tiempo: receta.tiempo,
                descripcion: receta.descripcion,
                categoria_id: parseInt(receta.categoria_id),
                usuario_id: parseInt(receta.usuario_id),
                foto: foto
            }
        });

        return {estado: HttpStatus.CREATED, mensaje: "Receta creada correctamente"};
    }

    async update(id:any, receta:RecetaDto){

        let resultado = await this.prisma.receta.findFirst({
            where: { id: Number(id) }
        });

        if(!resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la Receta"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'RecetaNoEncontrada', message: 'No se encontro la Receta' }});
        }

        await this.prisma.receta.update({
            where: { id: Number(id) },
            data: { 
                nombre: receta.nombre,
                slug: slugify(receta.nombre, { lower: true }),
                tiempo: receta.tiempo,
                descripcion: receta.descripcion,
                categoria_id: parseInt(receta.categoria_id)
            }
        }); 

        return {estado: HttpStatus.NO_CONTENT, mensaje: "Receta actualizada correctamente"};
    }

    async deleteById(id:any){

        let resultado = await this.prisma.receta.findFirst({
            where: { id: Number(id) }
        });

        if(!resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la Receta"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'RecetaNoEncontrada', message: 'No se encontro la Receta' }});
        }

        fs.unlink(`./assets/uploads/recetas/${resultado.foto}`, ()=> {});

        await this.prisma.receta.delete({
            where: { id: Number(id) }
        }); 

        return {estado: HttpStatus.NO_CONTENT, mensaje: "Receta eliminada correctamente"};
    }

    async updatePhotoFile(id:any, foto: any){

        let resultado = await this.prisma.receta.findFirst({
            where: { id: Number(id) }
        });

        if(!resultado){
            
            fs.unlink(`./assets/uploads/recetas/${foto}`, ()=> {});

            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "No se encontro la Receta"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'RecetaNoEncontrada', message: 'No se encontro la Receta' }});
        }

        fs.unlink(`./assets/uploads/recetas/${resultado.foto}`, ()=> {});

        await this.prisma.receta.update({
            where: { id: Number(id) },
            data: { 
                foto: foto
                }
        }); 

        return {estado: HttpStatus.NO_CONTENT, mensaje: "Foto de Receta actualizada correctamente"};
    }
}
