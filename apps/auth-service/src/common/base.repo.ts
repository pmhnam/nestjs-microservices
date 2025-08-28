import { Injectable } from '@nestjs/common';
import { Prisma, PrismaClient } from 'apps/auth-service/generated/prisma';

type ITransaction = Prisma.TransactionClient;

@Injectable()
export abstract class BaseRepository<T> {
  constructor(private readonly db: PrismaClient) {}

  abstract create(item: T, txn?: ITransaction): Promise<T>;
  abstract findById(id: string, txn?: ITransaction): Promise<T | null>;
  abstract findAll(txn?: ITransaction): Promise<T[]>;
  abstract update(
    id: string,
    item: Partial<T>,
    txn?: ITransaction,
  ): Promise<T | null>;
  abstract delete(id: string, txn?: ITransaction): Promise<boolean>;

  runInTxn(cb: () => Promise<any>) {
    return this.db.$transaction(cb);
  }
}
