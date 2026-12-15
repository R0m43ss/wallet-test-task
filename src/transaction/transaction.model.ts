import { IsEnum, IsNotEmpty, IsNumber, IsOptional } from "class-validator";
import { TransactionStatus } from "../generated/prisma/client.js";
import { Field, Int, ObjectType } from "@nestjs/graphql";
import { Account } from "../account/account.model.js";
import { Transaction as PrismaTransaction } from "../generated/prisma/client.js";

@ObjectType()
export class Transaction implements PrismaTransaction {
    @Field(() => Int)
    id!: number;

    @Field(() => Int)
    accountFromId!: number | null;

    @Field(() => Int)
    accountToId!: number | null;

    @Field(() => Int)
    amount!: number;

    @Field(() => TransactionStatus)
    status!: TransactionStatus;

    @Field(() => Int)
    parentId!: number | null;

    @Field(() => Date)
    createdAt!: Date;

    @Field(() => Account)
    accountFrom: Account | undefined;

    @Field(() => Account)
    accountTo: Account | undefined;

    @Field(() => Transaction)
    parent: Transaction | undefined;

    @Field(() => [Transaction])
    children!: Transaction[];
}

export class CreateTransactionInput {
    @IsOptional()
    accountFromId: number | undefined;

    @IsOptional()
    accountToId: number | undefined;

    @IsNumber()
    @IsNotEmpty()
    amount!: number;

    @IsEnum(TransactionStatus)
    @IsNotEmpty()
    status!: TransactionStatus;

    @IsOptional()
    parentId: number | undefined;

    @IsOptional()
    createdAt!: string;
}

export class UpdateTransactionInput {
    @IsOptional()
    accountFromId: number | undefined;

    @IsOptional()
    accountToId: number | undefined;

    @IsNumber()
    @IsNotEmpty()
    amount!: number;

    @IsEnum(TransactionStatus)
    @IsNotEmpty()
    status!: TransactionStatus;

    @IsOptional()
    parentId: number | undefined;
}