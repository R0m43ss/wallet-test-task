import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { CreateUserInput, UpdateUserInput, User } from "./user.model.js";
import { Prisma } from "../generated/prisma/client.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { Account } from "../account/account.model.js";

@Resolver(() => User)
export class UserResolver {
    constructor(
        private readonly prismaService: PrismaService,
    ) {}

    @Query(() => User)
    async findUser(@Args('id', { type: () => Int }) id: number) {
        return this.prismaService.user.findUnique({ where: { id } });
    }

    @Query(() => [User])
    async findAll() {
        return this.prismaService.user.findMany();
    }

    @Query(() => [User])
    async find(@Args('condition') condition: Prisma.UserWhereInput) {
        return this.prismaService.user.findMany({ where: condition });
    }

    @ResolveField(() => [Account])
    async accounts(@Parent() user: User) {
        return this.prismaService.account.findMany({ where: { userId: user.id } });
    }

    @Mutation(() => User)
    async createUser(@Args('input') input: CreateUserInput) {
        return this.prismaService.user.create({ data: input });
    }

    @Mutation(() => User)
    async updateUser(
        @Args('id', { type: () => Int }) id: number, 
        @Args('input') input: UpdateUserInput
    ) {
        return this.prismaService.user.update({ data: input, where: { id } });
    }

    @Mutation(() => User)
    async deleteUser(@Args('id', { type: () => Int }) id: number) {
        return this.prismaService.user.delete({ where: { id } });
    }
}