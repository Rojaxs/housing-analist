import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

@Entity('users')

export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;
}
