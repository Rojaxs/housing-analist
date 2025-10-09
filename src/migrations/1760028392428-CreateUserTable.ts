import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableIndex,
} from 'typeorm';

export class CreateUserTable1760028392428 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'nome', type: 'varchar', length: '120', isNullable: false },
          { name: 'email', type: 'varchar', length: '255', isNullable: false },
          { name: 'senha', type: 'varchar', length: '255', isNullable: false },
        ],
      }),
      true,
    );

    const table = await queryRunner.getTable('users');
    const has = table?.indices.some((i) => i.name === 'UQ_users_email');
    if (!has) {
      await queryRunner.createIndex(
        'users',
        new TableIndex({
          name: 'UQ_users_email',
          columnNames: ['email'],
          isUnique: true,
        }),
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
