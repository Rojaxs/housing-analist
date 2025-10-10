import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateEmpreendimentosTable1760028402262
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'empreendimentos',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'nome', type: 'varchar', length: '150', isNullable: false },
          { name: 'cidade', type: 'varchar', length: '120', isNullable: false },
          { name: 'uf', type: 'char', length: '2', isNullable: false },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'empreendimentos',
      new TableIndex({
        name: 'IDX_emp_cidade',
        columnNames: ['cidade'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
