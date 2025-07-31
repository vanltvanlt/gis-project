import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('users')
export class Users {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false })
  user_name!: string;

  @Column({ nullable: false })
  user_password!: string;

  @Column({ nullable: true })
  last_login?: Date;
}
