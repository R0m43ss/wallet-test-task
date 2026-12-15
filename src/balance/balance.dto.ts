import { Field, Int, ObjectType, OmitType } from "@nestjs/graphql";
import { User } from "../user/user.model.js";
import { Account } from "../account/account.model.js";
import { TransactionStatus } from "../generated/prisma/client.js";
import { Transaction } from "../transaction/transaction.model.js";

@ObjectType()
export class UserBalanceDto extends OmitType(User, ['accounts'] as const) {
    @Field(() => String)
    name!: string;

    @Field(() => [AccountDto])
    accounts?: AccountDto[];

    static fromEntity(user: any) {
        const dto = new UserBalanceDto();
        dto.id = user.id;
        dto.name = user.name;

        if (user.accounts) {
            dto.accounts = user.accounts.map((acc: any) => AccountDto.fromEntity(acc));
        }
        
        return dto;
    }
}

@ObjectType()
export class AccountDto extends OmitType(Account, ['user', 'outgoing', 'incoming'] as const) {
    @Field(() => String)
    currency!: string;
    
    @Field(() => Int)
    balance?: number;

    @Field(() => Int)
    available?: number;

    @Field(() => [TransactionDto])
    transactions?: TransactionDto[];

    @Field(() => [MonthlyStat])
    monthlyStats?: MonthlyStat[];

    static fromEntity(account: any) {
        const dto = new AccountDto();
        dto.id = account.id;
        dto.currency = account.currency;

        if (account.incoming || account.outgoing) {
            const incoming = [ ...(account.incoming ?? []) ].filter((tran: any) => tran.status === TransactionStatus.COMPLETED);
            const outgoing = [ ...(account.outgoing ?? []) ].filter((tran: any) => tran.status === TransactionStatus.COMPLETED);

            const transactions = [ ...incoming, ...outgoing ];
            dto.transactions = transactions.map((tran: any) => TransactionDto.fromEntity(tran));

            const income = incoming.map((tran: any) => Number(tran.amount ?? 0)).reduce((sum, current) => sum + current);
            const expenses = outgoing.map((tran: any) => Number(tran.amount ?? 0)).reduce((sum, current) => sum + current);

            dto.balance = income - expenses;
            dto.available = Math.max(income - expenses, 0);
        }

        return dto;
    }
}

@ObjectType()
export class TransactionDto extends OmitType(Transaction, ['parent', 'children'] as const) {
    amount!: number;
    createdAt!: Date;

    static fromEntity(transaction: any) {
        const dto = new TransactionDto();
        dto.id = transaction.id;
        dto.amount = transaction.amount;
        dto.createdAt = transaction.createdAt;

        return dto;
    }
}

export class MonthlyStat {
    month!: Month;
    income!: number;
    expense!: number;
    count!: number;

    constructor(month: Month, income: number, expense: number, count: number) {
        this.month = month;
        this.income = income;
        this.expense = expense;
        this.count = count;
    }
}

export enum Month {
    January = 1,
    February = 2,
    March = 3,
    April = 4,
    May = 5,
    June = 6,
    July = 7,
    August = 8,
    September = 9,
    October = 10,
    November = 11,
    December = 12,
}