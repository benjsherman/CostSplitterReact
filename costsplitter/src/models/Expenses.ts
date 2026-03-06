import { Person } from "./Person.ts";
import { Transactions } from "./Transactions.ts";
import { dinero, add, type Dinero } from 'dinero.js';
import { USD } from 'dinero.js/currencies';

class Expenses {
    person: Person;
    transactions: Transactions
    constructor(name: string, transactions: Transactions) {
        this.person = {
            name: name
        }
        this.transactions = transactions
    }
};