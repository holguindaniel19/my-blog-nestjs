import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/entities/user.entities.js';
import { use } from 'passport';
import { Payload } from './models/payload.model.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService
  ) {}

  async validateUser (email: string, pass: string){
    const user = await this.userService.gestUserByEmail(email);
    if(!user){
      throw new UnauthorizedException('Unauthorized')
    }

    const isMatch = await bcrypt.compare(pass, user.password)
    if(!isMatch){
      throw new UnauthorizedException('Unauthorized')
    }
    return user;
  }

  generateToken(user: User){
    const payload: Payload = { sub: user.id}
    return this.jwtService.sign(payload)
  }
}
