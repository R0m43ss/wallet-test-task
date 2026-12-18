import { Module } from "@nestjs/common";
import { AccountDtoResolver, BalanceResolver } from "./balance.resolver.js";

@Module({
    providers: [BalanceResolver, AccountDtoResolver]
})
export class BalanceModule {}