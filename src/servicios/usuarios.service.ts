import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { RegistroDto } from 'src/dto/RegistroDto';
import * as bcript from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { MailerService } from '@nestjs-modules/mailer';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsuariosService {

    private prisma: any;
        
    constructor(private mailerService: MailerService, private jwtService: JwtService){
        this.prisma = new PrismaClient();
    }

    async register(registro:RegistroDto, request:any){
    
        let resultado = await this.prisma.usuario.findFirst({
            where: { correo: registro.correo }
        });

        if(resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "Usuario con correo registrado ya existe"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'UsuarioDuplicado', message: 'Usuario con correo registrado ya existe"' }});
        }
    
        let token = uuidv4();
        let url = `${request.protocol}://${request.get('Host')}/usuarios/verificacion/${token}`;

        await this.prisma.usuario.create({
            data: {
                nombre: registro.nombre,
                correo: registro.correo,
                password: await bcript.hash(registro.password, 10),
                token: token
            }
        });

        await this.mailerService.sendMail({
            to: registro.correo, 
            from: 'juanmoisesmorilopez@gmail.com', 
            subject: 'Verificación de cuenta',
            text: 'Activa tu cuenta desde la siguiente direccion. '+ url,
        });

        return {estado: HttpStatus.CREATED, mensaje: "Usuario registrado correctamente"};
    }    

    async verificacion(token:string, resonse: any){
    
        let resultado = await this.prisma.usuario.findFirst({
            where: { token: token, estado_id: 2 }
        });

        if(!resultado){
            throw new HttpException({estado: HttpStatus.NOT_FOUND, error: "Token de verificación no disponible"}, 
                HttpStatus.NOT_FOUND,{cause: { name: 'TokenNoDisponible', message: 'Token de verificación no disponible' }});
        }

        await this.prisma.usuario.update({
            where: { id: Number(resultado.id) },
            data: { 
                estado_id: 1,
                token: ''
            }
        }); 

        return  resonse.redirect(`${process.env.BASE_URL_FRONTEND_LOGIN}`); 
    }

    async login(correo:string, password:string){
    
        let resultado = await this.prisma.usuario.findFirst({
            where: { correo: correo, estado_id: 1 }
        });

        if(!resultado){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "Usuario no encontrado"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'UsuarioNoEncontrado', message: 'Usuario no encontrado' }});
        }

        let passwordValido = await bcript.compare(password, resultado.password);

        if(!passwordValido){
            throw new HttpException({estado: HttpStatus.BAD_REQUEST, error: "Password de usuario no valido"}, 
                HttpStatus.BAD_REQUEST,{cause: { name: 'PasswordNoValido', message: 'Password de usuario no valido' }});
        }

        let payload = { username: resultado.correo, sub: resultado.id };
        
        return  {id: resultado.id, nombre: resultado.nombre, token: this.jwtService.sign(payload)};
    }
}
