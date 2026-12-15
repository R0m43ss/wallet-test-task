import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { Transaction } from "../transaction/transaction.model.js";
import { Field, Int, ObjectType } from "@nestjs/graphql";
import { Account as PrismaAccount } from "../generated/prisma/client.js";
import { User } from "../user/user.model.js";

@ObjectType()
export class Account implements PrismaAccount {
    @Field(() => Int)
    id!: number;

    @Field(() => Int)
    userId!: number;

    @Field(() => String)
    currency!: string;

    @Field(() => User)
    user!: User;

    @Field(() => [Transaction])
    outgoing!: Transaction[];

    @Field(() => [Transaction])
    incoming!: Transaction[];
}

export class CreateAccountInput {
    @IsNumber()
    @IsNotEmpty()
    userId!: number;

    @IsString()
    @IsNotEmpty()
    currency!: string;
}

export class UpdateAccountInput {
    @IsNumber()
    @IsNotEmpty()
    userId!: number;

    @IsString()
    @IsNotEmpty()
    currency!: string;
}