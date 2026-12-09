import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from '../dto/create-category.dto.js';
import { UpdateCategoryDto } from '../dto/update-category.dto.js';
import { Category } from '../entities/category.entity.js';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async create(body: CreateCategoryDto) {
    try {
      const newCategory = await this.categoriesRepository.save(body);
      return newCategory;
    } catch {
      throw new BadRequestException('Error creating category');
    }
  }

  async findAll() {
    const categories = await this.categoriesRepository.find();
    return categories;
  }

  async findOne(id: number) {
    const category = await this.categoriesRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return category;
  }

  async update(id: number, body: UpdateCategoryDto) {
    const category = await this.findOne(id);
    try {
      const updatedCategory = this.categoriesRepository.merge(category, body);
      const savedCategory = await this.categoriesRepository.save(updatedCategory);
      return savedCategory;
    } catch {
      throw new BadRequestException('Error updating category');
    }
  }

  async remove(id: number) {
    const category = await this.findOne(id);
    await this.categoriesRepository.delete(category.id);
    return { message: 'Category deleted' };
  }
}
