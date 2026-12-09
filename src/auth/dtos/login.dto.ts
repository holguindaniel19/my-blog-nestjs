import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../users/entities/user.entities.js';

// Solo para documentación: el body de /auth/login lo procesa la estrategia local de Passport.
export class LoginDto {
  @ApiProperty({ example: 'daniel@example.com' })
  email: string;

  @ApiProperty({ example: 'SuperSecreta123' })
  password: string;
}

export class LoginResponseDto {
  @ApiProperty({ type: () => User })
  user: User;

  @ApiProperty({
    description: 'JWT para enviar en el header Authorization: Bearer <token>',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTcwMDAwMDAwMH0.abc123',
  })
  access_token: string;
}
