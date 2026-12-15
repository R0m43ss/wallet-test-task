import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { Account, CreateAccountInput, UpdateAccountInput } from "./account.model.js";
import { Prisma } from "../generated/prisma/client.js";
import { PrismaService } from "../prisma/prisma.service.js";

@Resolver(() => Account)
export class AccountResolver {
    constructor(
        private readonly prismaService: PrismaService
    ) {}

    @Query(() => Account)
    async findAccount(@Args('id', { type: () => Int }) id: number) {
        return this.prismaService.account.findUnique({ where: { id } });
    }

    @Query(() => [Account])
    async findAll() {
        return this.prismaService.account.findMany();
    }

    @Query(() => [Account])
    async find(@Args('condition') condition: Prisma.AccountWhereInput) {
        return this.prismaService.account.findMany({ where: condition });
    }

    @ResolveField()
    async user(@Parent() account: Account) {
        return this.prismaService.user.findUnique({ where: { id: account.userId } });
    }

    @ResolveField()
    async outgoing(@Parent() account: Account) {
        return this.prismaService.transaction.findMany({ where: { accountFromId: account.id } });
    }

    @ResolveField()
    async incoming(@Parent() account: Account) {
        return this.prismaService.transaction.findMany({ where: { accountToId: account.id } });
    }

    @Mutation(() => Account)
    async createAccount(@Args('input') input: CreateAccountInput) {
        return this.prismaService.account.create({ data: input });
    }

    @Mutation(() => Account)
    async updateAccount(
        @Args('id', { type: () => Int }) id: number, 
        @Args('input') input: UpdateAccountInput
    ) {
        return this.prismaService.account.update({ data: input, where: { id } })
    }

    @Mutation(() => Account)
    async deleteAccount(@Args('id', { type: () => Int }) id: number) {
        return this.prismaService.account.delete({ where: { id } });
    }
}