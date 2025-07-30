import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { FoodGroup } from './food-group.entity';

@Entity('users')
export class Users {
  @PrimaryGeneratedColumn()
  id!: number;

  // Tên nhà hàng - có thể để trống nếu chưa có
  @Column({ type: 'varchar', length: 255, nullable: true })
  user_name?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  user_password?: string;


    @Column({ type: 'varchar', nullable: true })
    last_login?: Date;

  
}
