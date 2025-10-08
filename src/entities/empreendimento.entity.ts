import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Unidade } from './unidade.entity';

@Entity('empreendimentos')
export class Empreendimento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nome: string;

  @Column({ length: 120 })
  cidade: string;

  @Column({ length: 2 })
  uf: string;

  @OneToMany(() => Unidade, (unit) => unit.empreendimento, { cascade: false })
  unidades: Unidade[];
}
