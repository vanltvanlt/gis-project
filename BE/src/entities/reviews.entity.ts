import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('reviews')
export class Reviews {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: true })
  user_id!: number;

 @Column({ nullable: true })
  user_name!: string;

  @Column({nullable: true
  })
  review_time!: string;

  @Column({nullable: true})
  rating!: number;

  @Column({nullable: true})
  comment!: string;

  @Column()
  restaurant_id!: number;


}
