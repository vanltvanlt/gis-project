import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('restaurants')
export class Restaurant {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column('float')
  longitude!: number;

  @Column('float')
  latitude!: number;

  // Khi đã có entity FoodGroup thì mở lại các dòng dưới
  // @ManyToOne(() => FoodGroup, (group) => group.restaurants)
  // @JoinColumn({ name: 'id_group' })
  // group!: FoodGroup;

  @Column({ name: 'price_max', type: 'float' })
  priceMax!: number;

  @Column({ name: 'price_min', type: 'float' })
  priceMin!: number;

  @Column({ name: 'create_date', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createDate!: Date;

  @Column({ name: 'modify_date', type: 'timestamp', nullable: true })
  modifyDate!: Date;

  @Column({ name: 'service_type', type: 'int' })
  serviceType!: number;

  @Column()
  address!: string;

  @Column({ name: 'open_hour' })
  openHour!: string;

  @Column({ name: 'closed_hour' })
  closedHour!: string;

  @Column({ name: 'main_poster' })
  mainPoster!: string;

  // Khi đã có entity Image thì mở lại các dòng dưới
  // @OneToMany(() => Image, (image) => image.restaurant)
  // images!: Image[];
}