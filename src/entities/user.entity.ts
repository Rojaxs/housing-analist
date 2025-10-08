import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')

export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  nome: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  senha: string;
}
