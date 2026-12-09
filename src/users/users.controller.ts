import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUserDto, UpdateUserDto } from './dtos/user.dto.js';
import { UsersService } from './users.service.js';
import { User } from './entities/user.entities.js';
import { Profile } from './entities/profile.entities.js';
import { Post as PostEntity } from '../posts/entities/post.entity.js';
import { MessageResponseDto } from '../common/dtos/message-response.dto.js';

@ApiTags('Users')
@Controller('users')
export class UsersController {

  constructor(private usersService: UsersService){}

  @Get()
  @ApiOperation({ summary: 'Listar todos los usuarios con su perfil' })
  @ApiOkResponse({ type: [User] })
  getUser(){
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un usuario por ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: User })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  @ApiForbiddenResponse({ description: 'Sin permiso para ver este usuario' })
  finUser(@Param('id', ParseIntPipe) id:number){
    return this.usersService.getUserBy(id);
  }

  @Get(':id/profile')
  @ApiOperation({ summary: 'Obtener el perfil de un usuario' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: Profile })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  getProfile(@Param('id', ParseIntPipe) id:number){
    return this.usersService.getProfileUserByUserId (id);
  }

  @Get(':id/posts')
  @ApiOperation({ summary: 'Listar los posts de un usuario' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: [PostEntity] })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  getPosts(@Param('id', ParseIntPipe) id:number){
    return this.usersService.getPostsByUserId (id);
  }

  @Post()
  @ApiOperation({ summary: 'Registrar un usuario nuevo junto con su perfil' })
  @ApiCreatedResponse({ type: User })
  @ApiBadRequestResponse({ description: 'Datos inválidos o email ya registrado' })
  createUser(@Body() body:CreateUserDto) {
    return this.usersService.create(body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un usuario' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: MessageResponseDto, example: { message: 'User deleted' } })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  deleteUser(@Param('id', ParseIntPipe) id: number){
    return this.usersService.delete(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un usuario y/o su perfil' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: User })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() body:UpdateUserDto){
    return this.usersService.update(id, body);
  }
}
