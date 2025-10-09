import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateUnidadesTable1760028409946 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'unidades',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'empreendimento_id', type: 'int', isNullable: false },
          { name: 'torre', type: 'varchar', length: '50', isNullable: false },
          { name: 'numero', type: 'varchar', length: '50', isNullable: false },
          {
            name: 'area_privativa',
            type: 'decimal',
            precision: 10,
            scale: 2,
            isNullable: false,
          },
          {
            name: 'preco',
            type: 'decimal',
            precision: 12,
            scale: 2,
            isNullable: false,
          },
          {
            name: 'status',
            type: 'enum',
            enum: ['DISPONIVEL', 'RESERVADO', 'VENDIDO'],
            isNullable: false,
          },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'unidades',
      new TableIndex({
        name: 'IDX_unidades_status',
        columnNames: ['status'],
      }),
    );
    await queryRunner.createIndex(
      'unidades',
      new TableIndex({
        name: 'IDX_unidades_preco',
        columnNames: ['preco'],
      }),
    );
    await queryRunner.createIndex(
      'unidades',
      new TableIndex({
        name: 'IDX_unidades_emp',
        columnNames: ['empreendimento_id'],
      }),
    );

    await queryRunner.createForeignKey(
      'unidades',
      new TableForeignKey({
        name: 'FK_unidades_emp',
        columnNames: ['empreendimento_id'],
        referencedTableName: 'empreendimentos',
        referencedColumnNames: ['id'],
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
