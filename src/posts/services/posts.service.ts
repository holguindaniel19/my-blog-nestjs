import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostDto } from '../dto/create-post.dto.js';
import { UpdatePostDto } from '../dto/update-post.dto.js';
import { Post } from '../entities/post.entity.js';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async create(body: CreatePostDto, userId: number) {
    try {
      const newPost = await this.postsRepository.save({
        ...body,
        user: { id: userId},
        categories: body.categoryIds?.map((id) => ({ id }))
      });
      return this.findOne(newPost.id);
    } catch {
      throw new BadRequestException('Error creating post');
    }
  }

  async findAll() {
    const posts = await this.postsRepository.find({
      relations: {
        user: {
          profile: true,
        },
        categories: true
      }
  });
    return posts;
  }

  async findOne(id: number) {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: {
        user: {
          profile: true,
        },
        categories: true
      },
    });
    if (!post) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
    return post;
  }

  async update(id: number, body: UpdatePostDto) {
    const post = await this.findOne(id);
    try {
      const updatedPost = this.postsRepository.merge(post, body);
      const savedPost = await this.postsRepository.save(updatedPost);
      return savedPost;
    } catch {
      throw new BadRequestException('Error updating post');
    }
  }

  async remove(id: number) {
    const post = await this.findOne(id);
    await this.postsRepository.delete(post.id);
    return { message: 'Post deleted' };
  }

  async getPostsByCategoryId( categoryId: number){
    const posts = await this.postsRepository.find({
      where: {
        categories: {
          id: categoryId
        }
      },
      relations: {
        user: {
          profile:true
        }
      }
    })
    return posts;
  }
}
