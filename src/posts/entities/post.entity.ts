import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, type Relation, UpdateDateColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import { User } from "../../users/entities/user.entities.js";
import { Category } from "./category.entity.js";

@Entity({
  name: 'posts'
})
export class Post {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Primeros pasos con NestJS' })
  @Column({type: 'varchar', length: 255})
  title: string;

  @ApiProperty({ example: 'NestJS es un framework de Node.js para construir aplicaciones del lado del servidor...', nullable: true })
  @Column({ type: 'text', nullable:true})
  content: string;

  @ApiProperty({ example: true })
  @Column({ type: 'boolean', default: true, name: 'is_draft'})
  isDraft: boolean;

  @ApiProperty({ example: 'https://picsum.photos/800/400', nullable: true })
  @Column({ type: 'varchar', length: 900, name: 'cover_image', nullable:true})
  coverImage: string;

  @ApiProperty({ example: 'Una introducción práctica a NestJS', nullable: true })
  @Column({ type: 'varchar', length: 255, name: 'summary', nullable:true})
  summary: string;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @CreateDateColumn({type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at'})
    createdAt: Date;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @UpdateDateColumn({type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at'})
  updatedAt: Date;

  @ApiProperty({ type: () => User })
  @ManyToOne(() => User, (user) => user.posts, { nullable: false})
  @JoinColumn({ name: 'user_id'})
  user: Relation<User>;

  @ApiProperty({ type: () => [Category] })
  @ManyToMany(() => Category, (category) => category.posts)
  @JoinTable({
    name: 'posts_categories',
    joinColumn: {
      name: 'post_id',
      referencedColumnName: 'id'
    },
    inverseJoinColumn: {
      name: 'category_id',
      referencedColumnName: 'id'
    }
  })
  categories: Category[];
}
