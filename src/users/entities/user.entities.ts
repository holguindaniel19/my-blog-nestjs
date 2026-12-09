import { BeforeInsert, BeforeUpdate, Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, type Relation, UpdateDateColumn } from "typeorm";
import bcrypt from "bcrypt";
import { Profile } from "./profile.entities.js";
import { Post } from "../../posts/entities/post.entity.js";
import { Exclude } from "class-transformer";
import { ApiHideProperty, ApiProperty } from "@nestjs/swagger";

@Entity({
  name: 'users',
})
export class User {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'daniel@example.com' })
  @Column({type: 'varchar', length: 255, unique: true})
  email: string;

  @ApiHideProperty()
  @Exclude()
  @Column({type:'varchar', length:255})
  password:string;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @CreateDateColumn({type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at'})
  createdAt: Date;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @UpdateDateColumn({type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at'})
  updatedAt: Date;

  @ApiProperty({ type: () => Profile })
  @OneToOne(() => Profile, { nullable: false, cascade: true})
  @JoinColumn({ name: 'profile_id'})
  profile: Profile;

  @ApiHideProperty()
  @OneToMany(() => Post, (post) => post.user)
  posts: Relation<Post[]>;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword(){
    // Evita volver a hashear una contraseña que ya está hasheada
    if (!this.password || this.password.startsWith('$2')) {
      return;
    }
    this.password = await bcrypt.hash(this.password, 10);
  }
}
