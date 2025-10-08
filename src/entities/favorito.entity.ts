import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, Unique, CreateDateColumn, JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Unidade } from './unidade.entity';

@Entity('favoritos')
@Unique(['userId', 'unidadeId']) // impede duplicados do mesmo user na mesma unidade
export class Favorito {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  unidadeId: number;

  @ManyToOne(() => Unidade, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'unidadeId' })
  unidade: Unidade;

  @CreateDateColumn()
  createdAt: Date;
}