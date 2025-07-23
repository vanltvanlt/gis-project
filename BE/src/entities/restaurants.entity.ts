import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { FoodGroup } from './food-group.entity';

@Entity('restaurants')
export class Restaurant {
  @PrimaryGeneratedColumn()
  id!: number;

  // Tên nhà hàng - có thể để trống nếu chưa có
  @Column({ type: 'varchar', length: 255, nullable: true })
  name?: string;

  // Kinh độ
  @Column({ type: 'float', nullable: true })
  longitude?: number;

  // Vĩ độ
  @Column({ type: 'float', nullable: true })
  latitude?: number;

  // Giá tối đa
  @Column({ name: 'price_max', type: 'float', nullable: true })
  priceMax?: number;

  // Giá tối thiểu
  @Column({ name: 'price_min', type: 'float', nullable: true })
  priceMin?: number;

  // Ngày tạo - default CURRENT_TIMESTAMP
  @Column({
    name: 'create_date',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createDate!: Date;

  // Ngày cập nhật
  @Column({ name: 'modify_date', type: 'timestamp', nullable: true })
  modifyDate?: Date;

  // Loại dịch vụ - mặc định 0
  @Column({ name: 'service_type', type: 'int', default: 0 })
  serviceType!: number;

  // Địa chỉ - có thể để trống
  @Column({ type: 'varchar', length: 500, nullable: true })
  address?: string;

  // Giờ mở cửa - có thể để trống
  @Column({ name: 'open_hour', type: 'varchar', length: 20, nullable: true })
  openHour?: string;

  // Giờ đóng cửa - có thể để trống
  @Column({ name: 'closed_hour', type: 'varchar', length: 20, nullable: true })
  closedHour?: string;

  // Ảnh chính - có thể để trống
  @Column({ name: 'main_poster', type: 'varchar', length: 255, nullable: true })
  mainPoster?: string;

  @ManyToOne(() => FoodGroup, (group) => group.restaurants)
  @JoinColumn({ name: 'id_group' })
  group!: FoodGroup;


  // Khi đã có entity Image thì mở lại
  // @OneToMany(() => Image, (image) => image.restaurant)
  // images!: Image[];
}
