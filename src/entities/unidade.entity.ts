import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';
import { Empreendimento } from './empreendimento.entity';

export enum StatusUnidade {
  DISPONIVEL = 'DISPONIVEL',
  RESERVADO = 'RESERVADO',
  VENDIDO = 'VENDIDO',
}

@Entity('unidades')
export class Unidade {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'empreendimento_id' })
  empreendimentoId: number;

  @ManyToOne(() => Empreendimento, (e) => e.unidades, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'empreendimento_id' })
  empreendimento: Empreendimento;

  @Column({ length: 50 })
  torre: string;

  @Column({ length: 50 })
  numero: string;

  @Column('decimal', { precision: 10, scale: 2 })
  area_privativa: string;

  @Column('decimal', { precision: 12, scale: 2 })
  preco: string;

  @Column({ type: 'enum', enum: StatusUnidade })
  status: StatusUnidade;
}
