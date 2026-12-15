import { Module } from "@nestjs/common";
import { TransactionResolver } from "./transaction.resolver.js";

@Module({
    providers: [TransactionResolver]
})
export class TransactionModule {}