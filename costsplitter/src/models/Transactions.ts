import { dinero, add, type Dinero, toDecimal } from 'dinero.js';
import { USD } from 'dinero.js/currencies';
import { Transaction } from './Transaction.ts';

export class Transactions {
    transactions: Record<string,Transaction>;
    get total(): string {

        let totalAmount = dinero({ amount: 0, currency: USD })
        for (const t of Object.entries(this.transactions)) {
            totalAmount = add(totalAmount, t[1].amount);
        }
        let amt = toDecimal(totalAmount);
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