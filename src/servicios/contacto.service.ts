import { MailerService } from '@nestjs-modules/mailer';
import { HttpStatus, Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { ContactoDto } from 'src/dto/ContactoDto';

@Injectable()
export class ContactoService {

    private prisma: any;
    
    constructor(private mailerService: MailerService){
        this.prisma = new PrismaClient();
    }

    
    async create(contacto:ContactoDto){
    
        await this.prisma.contacto.create({
            data: {
                nombre: contacto.nombre,
                correo: contacto.correo,
                telefono: contacto.telefono,
                mensaje: contacto.mensaje
            }
        });

        await this.mailerService.sendMail({
            to: contacto.correo, 
            from: 'juanmoisesmorilopez@gmail.com', 
            subject: 'Prueba de contacto nestjs',
            text: `Has recibido un nuevo mensaje de contacto de ${contacto.nombre} (${contacto.correo}, ${contacto.telefono}):\n\n${contacto.mensaje}`,
        });

        return {estado: HttpStatus.CREATED, mensaje: "Registro de Contacto creado correctamente"};
    }
}
