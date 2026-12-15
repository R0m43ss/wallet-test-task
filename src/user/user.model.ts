import { Field, Int, ObjectType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';
import { Account, AccountDto } from '../account/account.model.js';
import { Prisma, User as PrismaUser } from "../generated/prisma/client.js";

@ObjectType()
export class User implements PrismaUser {
    @Field(() => Int)
    id!: number;

    @Field(() => String)
    name!: string;

    @Field(() => [Account])
    accounts!: Account[];
}

export class CreateUserInput {
    @IsString()
    @IsNotEmpty()
    name!: string;
}

export class UpdateUserInput {
    @IsString()
    @IsNotEmpty()
    name!: string;
}