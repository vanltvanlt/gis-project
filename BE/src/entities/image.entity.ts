import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('image')
export class Images {
  @PrimaryGeneratedColumn()
  image_id!: number;

  @Column()
  restaurants_id!: number;

  @Column({ nullable: true })
  image_url: string;

}
