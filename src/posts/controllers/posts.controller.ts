import { Controller, Get, Post, Body, Param, Delete, Put, ParseIntPipe, UseGuards, Req } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { PostsService } from '../services/posts.service.js';
import { CreatePostDto } from '../dto/create-post.dto.js';
import { UpdatePostDto } from '../dto/update-post.dto.js';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import { Payload } from '../../auth/models/payload.model.js';
import { Post as PostEntity } from '../entities/post.entity.js';
import { MessageResponseDto } from '../../common/dtos/message-response.dto.js';

@ApiTags('Posts')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiBearerAuth('jwt')
  @ApiOperation({ summary: 'Crear un post (el autor es el usuario del token)' })
  @ApiCreatedResponse({ type: PostEntity })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  create(@Body() createPostDto: CreatePostDto, @Req() req: Request) {
    const payload = req.user as Payload
    const userId = payload.sub
    return this.postsService.create(createPostDto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los posts con autor y categorías' })
  @ApiOkResponse({ type: [PostEntity] })
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un post por ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: PostEntity })
  @ApiNotFoundResponse({ description: 'Post no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  @ApiBearerAuth('jwt')
  @ApiOperation({ summary: 'Actualizar un post' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: PostEntity })
  @ApiNotFoundResponse({ description: 'Post no encontrado' })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(id, updatePostDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  @ApiBearerAuth('jwt')
  @ApiOperation({ summary: 'Eliminar un post' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: MessageResponseDto, example: { message: 'Post deleted' } })
  @ApiNotFoundResponse({ description: 'Post no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
  }
}
