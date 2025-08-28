import { Account, Prisma } from 'apps/auth-service/generated/prisma';

export interface IAccountRepository {
  findByEmail(
    email: string,
    txn?: Prisma.TransactionClient,
  ): Promise<Account | null>;
}
