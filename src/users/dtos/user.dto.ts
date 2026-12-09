import { Type } from "class-transformer";
import { IsEmail, IsNotEmpty, IsString, MinLength, ValidateNested } from "class-validator";
import { CreateProfileDto, UpdateProfileDto } from "./profile.dto.js";
import { ApiProperty, ApiPropertyOptional, OmitType, PartialType } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({
    description: 'Contraseña (mínimo 8 caracteres)',
    example: 'SuperSecreta123',
    minLength: 8,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;

  @ApiProperty({ description: 'Correo electrónico único', example: 'daniel@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Datos del perfil', type: () => CreateProfileDto })
  @ValidateNested()
  @Type(() => CreateProfileDto)
  @IsNotEmpty()
  profile: CreateProfileDto;
}

export class UpdateUserDto extends PartialType(OmitType(CreateUserDto, ['profile'])){
  @ApiPropertyOptional({ description: 'Datos del perfil a actualizar', type: () => UpdateProfileDto })
  @ValidateNested()
  @Type(() => UpdateProfileDto)
  @IsNotEmpty()
  profile: UpdateProfileDto;
}
