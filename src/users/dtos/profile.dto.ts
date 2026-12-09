import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, IsUrl } from "class-validator";

export class CreateProfileDto {
  @ApiProperty({ description: 'Nombre del usuario', example: 'Daniel' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Apellido del usuario', example: 'Holguín' })
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiPropertyOptional({
    description: 'URL de la imagen de perfil',
    example: 'https://i.pravatar.cc/300',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  avatar: string;
}

export class UpdateProfileDto extends PartialType(CreateProfileDto) {}
