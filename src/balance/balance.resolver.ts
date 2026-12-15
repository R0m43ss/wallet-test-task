import { Args, Int, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { AccountDto, Month, TransactionDto, UserBalanceDto } from "./balance.dto.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { TransactionStatus } from "../generated/prisma/enums.js";
import { groupByMonth } from "../util/helpers.js";

@Resolver(() => UserBalanceDto)
export class BalanceResolver {
    constructor(
        private readonly prismaService: PrismaService
    ) {}

    @Query(() => UserBalanceDto, { nullable: true })
    async userBalance(@Args('id', { type: () => Int }) id: number) {
        const user = await this.prismaService.user.findUnique({ where: { id } });
        return !!user ? UserBalanceDto.fromEntity(user) : null;
    }

    @ResolveField()
    async accounts(@Parent() dto: UserBalanceDto) {
        if (dto.accounts) return dto.accounts;

        const accounts = await this.prismaService.account.findMany({ where: { userId: dto.id } });

        return accounts.map((account: any) => AccountDto.fromEntity(account));
    }

    @ResolveField()
    async transactions(@Parent() dto: AccountDto) {
        if (dto.transactions) return this.transactions;

        const incoming = await this.prismaService.transaction.findMany({ where: { accountToId: dto.id, status: TransactionStatus.COMPLETED } });
        const outgoing = await this.prismaService.transaction.findMany({ where: { accountFromId: dto.id, status: TransactionStatus.COMPLETED } });

        const transactions = [ ...incoming, ...outgoing ];
        return transactions.map((tran) => TransactionDto.fromEntity(tran));
    }

    @ResolveField()
    async balance(@Parent() dto: AccountDto) {
        if (dto.balance) return dto.balance;

        const incoming = await this.prismaService.transaction.findMany({ where: { accountToId: dto.id, status: TransactionStatus.COMPLETED } });
        const outgoing = await this.prismaService.transaction.findMany({ where: { accountFromId: dto.id, status: TransactionStatus.COMPLETED } });

        const income = incoming.map((tran) => Number(tran.amount ?? 0)).reduce((sum, current) => sum + current);
        const expenses = outgoing.map((tran) => Number(tran.amount ?? 0)).reduce((sum, current) => sum + current);

        return income - expenses;
    }

    
    @ResolveField()
    async available(@Parent() dto: AccountDto) {
        if (dto.balance) return dto.balance;

        const incoming = await this.prismaService.transaction.findMany({ where: { accountToId: dto.id, status: TransactionStatus.COMPLETED } });
        const outgoing = await this.prismaService.transaction.findMany({ where: { accountFromId: dto.id, status: TransactionStatus.COMPLETED } });

        const income = incoming.map((tran) => Number(tran.amount ?? 0)).reduce((sum, current) => sum + current);
        const expenses = outgoing.map((tran) => Number(tran.amount ?? 0)).reduce((sum, current) => sum + current);

        return Math.max(income - expenses, 0);
    }

    @ResolveField()
    async monthlyStats(@Parent() dto: AccountDto) {
        if (dto.monthlyStats) return dto.monthlyStats;
   
        const incoming = (await this.prismaService.transaction.findMany({ where: { accountToId: dto.id, status: TransactionStatus.COMPLETED } })).map((tran) => TransactionDto.fromEntity(tran));
        const outgoing = (await this.prismaService.transaction.findMany({ where: { accountFromId: dto.id, status: TransactionStatus.COMPLETED } })).map((tran) => TransactionDto.fromEntity(tran));
        
        const incomingByMonth = groupByMonth(incoming);
        const outgoingByMonth = groupByMonth(outgoing);

        Object.values(Month).forEach((month) => {
            const currentIncoming = incomingByMonth[month];
            const currentOutgoing = outgoingByMonth[month];
            
            // TODO
        });
    }
}