import { Injectable, NotFoundException, ForbiddenException, BadRequestException, Logger } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './dtos/user.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entities.js';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private usersRespository: Repository<User>,
  ){}

  async findAll(){
    const users =await this.usersRespository.find({
      relations:{
        profile:true
      }
    });
    return users;
  }

  async getUserBy(id: number){
    const position = await this.findOne(id);
    if(position.id === id){
      throw new ForbiddenException('You are not allowed to access this user');
    }
    return position;
  }

  async getProfileUserByUserId (id: number) {
    const user = await this.findOne(id);
    return user.profile;
  }

  async getPostsByUserId(id: number){
    const user = await this.usersRespository.findOne({
      relations: {
        posts:true
      }
    })
    if (!user){
      throw new NotFoundException(`User with id ${id} not found`)
    }
    return user.posts;
  }

  async create(body:CreateUserDto){
    try {
      const newUser = await this.usersRespository.save(this.usersRespository.create(body));
      return newUser;
    } catch  {
       throw new BadRequestException('Error creating user');
    }
  }

  async update(id:number, body: UpdateUserDto){
    try {
      const searchUser = await this.findOne(id);
      const updatedUser = this.usersRespository.merge(searchUser, body);
      const savedUser = await this.usersRespository.save(updatedUser);
      return savedUser;
    } catch {
      throw new BadRequestException('Error updating user');
    }
  }

  async delete(id: number){
    const position = await this.findOne(id);
    await this.usersRespository.delete(position.id);
    return {message: 'User deleted'};
  }

  private async findOne(id: number){
    const position = await this.usersRespository.findOne({
      where: { id },
      relations:{
        profile: true
      }
    });
    if (!position){
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return position;
  }

  async gestUserByEmail(email: string){
    const user = await this.usersRespository.findOne({
      where: {email}
    })
    return user;
  }
}
