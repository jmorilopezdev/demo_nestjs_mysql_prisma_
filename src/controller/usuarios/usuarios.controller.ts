import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Req, Res, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { LoginDto } from 'src/dto/LoginDto';
import { RegistroDto } from 'src/dto/RegistroDto';
import { UsuariosService } from 'src/servicios/usuarios.service';

@ApiTags('Usuarios')
@Controller('usuarios')
export class UsuariosController {

    
    constructor(private usuariosService:UsuariosService){}

    @Post()
    @UsePipes(new ValidationPipe())
    @ApiOperation({ summary: 'Crea un registro de usuario.' })
    @ApiResponse({ status: HttpStatus.CREATED, description: 'Crea un registro de usuario.' })
    register(@Body() registro:RegistroDto, @Req() request: Request){
        return this.usuariosService.register(registro, request);
    }

    @Get('/verificacion/:token')
    @ApiOperation({ summary: 'Verifica el usuario mediante el token enviado al correo.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Verifica el usuario mediante el token enviado al correo.' })
    verificacion(@Param() params, @Res() response:any){
        return this.usuariosService.verificacion(params.token, response);
    }

    @Post('/login') 
    @UsePipes(new ValidationPipe())
    @ApiOperation({ summary: 'Login de usuario.' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Login de usuario.' })
    @HttpCode(HttpStatus.OK)
    login(@Body() login:LoginDto){
        return this.usuariosService.login(login.correo, login.password);
    }
}
