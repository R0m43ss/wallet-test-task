import { Module } from "@nestjs/common";
import { BalanceResolver } from "./balance.resolver.js";

@Module({
    providers: [BalanceResolver]
})
export class BalanceModule {}