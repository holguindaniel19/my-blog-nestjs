import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ description: 'Título del post', example: 'Primeros pasos con NestJS', maxLength: 255 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiPropertyOptional({
    description: 'Contenido completo del post',
    example: 'NestJS es un framework de Node.js para construir aplicaciones del lado del servidor...',
  })
  @IsString()
  @IsOptional()
  content: string;

  @ApiPropertyOptional({ description: 'Si es borrador (no publicado)', example: true, default: true })
  @IsBoolean()
  @IsOptional()
  isDraft?: boolean;

  @ApiPropertyOptional({
    description: 'URL de la imagen de portada',
    example: 'https://picsum.photos/800/400',
    maxLength: 255,
  })
  @IsUrl()
  @IsOptional()
  @MaxLength(255)
  coverImage: string;

  @ApiPropertyOptional({
    description: 'Resumen corto del post',
    example: 'Una introducción práctica a NestJS',
    maxLength: 255,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  summary: string;

  @ApiPropertyOptional({ description: 'IDs de las categorías del post', example: [1, 2], type: [Number] })
  @IsArray()
  @IsNumber({}, { each:true})
  @IsOptional()
  categoryIds?: number[]
}
