export class Transaction {
    timestamp: Date;
    description: string;
    amount: number;
    id: string;

    get dateStr(): string {
        let y = this.timestamp.getFullYear();
        let m = String(this.timestamp.getMonth() + 1).padStart(2, '0');
        let d = String(this.timestamp.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`
    }

    constructor(timestamp: Date, description: string, amount: number) {
        this.timestamp = timestamp;
        this.description = description;
        this.amount = amount;
        this.id = crypto.randomUUID();
    }
}