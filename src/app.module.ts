import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CategoriasService } from './servicios/categorias.service';
import { CategoriasController } from './controller/categorias/categorias.controller';
import { RecetasService } from './servicios/recetas.service';
import { RecetasController } from './controller/recetas/recetas.controller';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ContactoService } from './servicios/contacto.service';
import { ContactoController } from './controller/contacto/contacto.controller';
import { MailerModule } from '@nestjs-modules/mailer';
import { UsuariosService } from './servicios/usuarios.service';
import { UsuariosController } from './controller/usuarios/usuarios.controller';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt/jwt.strategy';

@Module({
  imports: [
    ServeStaticModule.forRoot({ rootPath: join(__dirname, '..', '..', 'assets')}),
    ConfigModule.forRoot({  isGlobal: true}),
    MailerModule.forRoot({
      transport: {
        host: process.env.SMTP_HOST,  
        secure: false,
        auth: {   
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      },
    }),
    JwtModule.register({
      secret: process.env.SERVER_JWT_SECRET || 'LMRX9mJ3pX2sD6qYSE7vQzU8h5GfTyVn',
      signOptions: { expiresIn: '24h' },
    })  
  ],
  controllers: [CategoriasController, RecetasController, ContactoController, UsuariosController],
  providers: [
    RecetasService, CategoriasService, ContactoService, UsuariosService, JwtStrategy],
})
export class AppModule { }
