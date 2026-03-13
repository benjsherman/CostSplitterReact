import { Transaction } from './Transaction.ts';

export class Transactions {
    transactions: Record<string,Transaction>;
    get total(): number {

        let totalAmount = 0;
        for (const t of Object.entries(this.transactions)) {
            totalAmount = totalAmount + t[1].amount;
        }
        let amt = totalAmount;
        return amt;
    }

    addTransaction = (trans: Transaction) =>{
        this.transactions[trans.id] = trans;
        return new Transactions(this.transactions);
    }

    removeTransaction = (id: string) => {
        delete this.transactions[id];
    }

    constructor(transactions: Record<string,Transaction>) {
        this.transactions = transactions;
    }
}