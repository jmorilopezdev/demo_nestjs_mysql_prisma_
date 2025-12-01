import { Body, Controller, HttpStatus, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ContactoDto } from 'src/dto/ContactoDto';
import { ContactoService } from 'src/servicios/contacto.service';

@ApiTags('Contacto')
@Controller('contacto')
export class ContactoController {

    constructor(private contactoService:ContactoService){}
    
    @Post()
    @UsePipes(new ValidationPipe())
    @ApiOperation({ summary: 'Crea un registro de contacto.' })
    @ApiResponse({ status: HttpStatus.CREATED, description: 'Crea un registro de contacto.' })
    create(@Body() contacto:ContactoDto){
        return this.contactoService.create(contacto);
    }

}
