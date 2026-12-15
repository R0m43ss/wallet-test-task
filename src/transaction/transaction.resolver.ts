import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { CreateTransactionInput, Transaction, UpdateTransactionInput } from "./transaction.model.js";
import { Prisma } from "../generated/prisma/client.js";
import { PrismaService } from "../prisma/prisma.service.js";

@Resolver(() => Transaction)
export class TransactionResolver {
    constructor(
        private readonly prismaService: PrismaService
    ) {}

    @Query(() => Transaction)
    async findTransaction(@Args('id', { type: () => Int }) id: number) {
        return this.prismaService.transaction.findUnique({ where: { id } });
    }

    @Query(() => [Transaction])
    async findAll() {
        return this.prismaService.transaction.findMany();
    }

    @Query(() => [Transaction])
    async find(@Args('condition') condition: Prisma.TransactionWhereInput) {
        this.prismaService.transaction.findMany({ where: condition });
    }

    @ResolveField()
    async accountFrom(@Parent() transaction: Transaction) {
        return transaction.accountFromId
            ? this.prismaService.account.findUnique({ where: { id: transaction.accountFromId } })
            : null;
    }

    @ResolveField()
    async accountTo(@Parent() transaction: Transaction) {
        return transaction.accountToId
            ? this.prismaService.account.findUnique({ where: { id: transaction.accountToId } })
            : null;
    }

    @ResolveField()
    async parent(@Parent() transaction: Transaction) {
        return transaction.parentId
            ? this.prismaService.transaction.findUnique({ where: { id: transaction.parentId } })
            : null;
    }

    @ResolveField()
    async children(@Parent() transaction: Transaction) {
        return this.prismaService.transaction.findMany({ where: { parentId: transaction.id } });
    }

    @Mutation(() => Transaction)
    async createTransaction(@Args('input') input: CreateTransactionInput) {
        return this.prismaService.transaction.create({ data: input });
    }

    @Mutation(() => Transaction)
    async updateTransaction(
        @Args('id', { type: () => Int }) id: number, 
        @Args('input') input: UpdateTransactionInput
    ) {
        return this.prismaService.transaction.update({ data: input, where: { id } });
    }

    @Mutation(() => Transaction)
    async deleteTransaction(@Args('id', { type: () => Int }) id: number) {
        return this.prismaService.transaction.delete({ where: { id } });
    }
}