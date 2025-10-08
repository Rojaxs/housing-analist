import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableUnique,
  TableIndex,
} from 'typeorm';

export class InitEmpty1759964156336 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
        new Table({
        name: 'favoritos',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'userId', type: 'int', isNullable: false },
          { name: 'unidadeId', type: 'int', isNullable: false },
          {
            name: 'createdAt',
            type: 'datetime',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createUniqueConstraint(
      'favoritos',
      new TableUnique({
        name: 'UQ_favoritos_user_unidade',
        columnNames: ['userId', 'unidadeId'],
      }),
    );

    await queryRunner.createIndex(
      'favoritos',
      new TableIndex({
        name: 'IDX_favoritos_user',
        columnNames: ['userId'],
      }),
    );

    await queryRunner.createIndex(
      'favoritos',
      new TableIndex({
        name: 'IDX_favoritos_unidade',
        columnNames: ['unidadeId'],
      }),
    );

    await queryRunner.createForeignKeys('favoritos', [
      new TableForeignKey({
        name: 'FK_favoritos_user',
        columnNames: ['userId'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      }),
      new TableForeignKey({
        name: 'FK_favoritos_unidade',
        columnNames: ['unidadeId'],
        referencedTableName: 'unidades',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      }),
    ]);

    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
