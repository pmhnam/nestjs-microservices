/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import {
  Account,
  Prisma,
  PrismaClient,
} from 'apps/auth-service/generated/prisma';
import { IAccountRepository } from '../interfaces/account.repo.interface';
import { BaseRepository } from '../../common/base.repo';

@Injectable()
export class AccountRepository
  extends BaseRepository<Account>
  implements IAccountRepository
{
  constructor(private readonly client: PrismaClient) {
    super(client);
  }

  async findByEmail(email: string, txn?: Prisma.TransactionClient) {
    const prisma = txn || this.client;
    return prisma.account.findUnique({
      where: { email, deletedAt: null },
    });
  }
  async findById(id: string, txn?: Prisma.TransactionClient) {
    const prisma = txn || this.client;
    return prisma.account.findUnique({
      where: { id, deletedAt: null },
    });
  }
  async findAll(txn?: Prisma.TransactionClient) {
    const prisma = txn || this.client;
    return prisma.account.findMany({
      where: { deletedAt: null },
    });
  }
  async update(id: string, data: any, txn?: Prisma.TransactionClient) {
    const prisma = txn || this.client;
    return prisma.account.update({
      where: { id, deletedAt: null },
      data,
    });
  }
  async delete(id: string, txn?: Prisma.TransactionClient) {
    const prisma = txn || this.client;
    await prisma.account.update({
      where: { id, deletedAt: null },
      data: { deletedAt: new Date() },
    });
    return true;
  }

  async create(
    dto: {
      email: string;
      password: string;
    },
    txn?: Prisma.TransactionClient,
  ) {
    const prisma = txn || this.client;
    return prisma.account.create({
      data: {
        email: dto.email,
        password: dto.password,
      },
    });
  }
}
