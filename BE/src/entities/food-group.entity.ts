import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Restaurant } from './restaurants.entity';

@Entity('food_group')
export class FoodGroup {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'group_name', type: 'varchar', length: 255 })
  groupName!: string;

  // Liên kết ngược với Restaurant
  @OneToMany(() => Restaurant, (restaurant) => restaurant.group)
  restaurants!: Restaurant[];
}
