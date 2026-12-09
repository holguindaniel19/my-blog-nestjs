import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({
  name: 'profile',
})
export class Profile {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Daniel' })
  @Column({type: 'varchar', length:255})
  name: string;

  @ApiProperty({ example: 'Holguín' })
  @Column({type: 'varchar', length:255, name: 'last_name'})
  lastName: string;

  @ApiProperty({ example: 'https://i.pravatar.cc/300', nullable: true })
  @Column({type: 'varchar', length:255, nullable:true})
  avatar: string;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP'
  })
  createdAt: Date;

  @ApiProperty({ example: '2026-12-04T14:00:00.000Z' })
  @CreateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP'
  })
  updatedAt: Date;
}
