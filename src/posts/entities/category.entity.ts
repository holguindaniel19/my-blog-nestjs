import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { ApiHideProperty, ApiProperty } from "@nestjs/swagger";
import { Post } from "./post.entity.js";

@Entity({
  name: 'categories'
})
export class Category {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Tecnología' })
  @Column({ type: 'varchar', length: 255, unique: true})
  name: string;

  @ApiProperty({ example: 'Artículos sobre programación y software', nullable: true })
  @Column({ type: 'varchar', length: 800, nullable: true})
  description: string;

  @ApiProperty({ example: 'https://picsum.photos/400/200', nullable: true })
  @Column({ type: 'varchar', length: 800, nullable: true, name: 'cover_image'})
  coverImage: string;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createAt: Date;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @UpdateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updateAt: Date;

  @ApiHideProperty()
  @ManyToMany(() => Post, (post) => post.categories)
  posts: Post[]
}
