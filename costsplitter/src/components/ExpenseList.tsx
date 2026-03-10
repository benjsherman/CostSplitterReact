import React, { useState } from 'react'
import { Transactions } from '../models/Transactions'
import { Transaction } from '../models/Transaction';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
interface TransactionsDataProps {
    transactions: Transactions
}

function clickToEdit() {
    const [text, setText] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    if (isEditing) {
        return 
    }
}
const ExpenseList: React.FC<TransactionsDataProps> = ({ transactions }) => {
    const trans = (transactions.transactions) as Record<string, Transaction>;
    const [value, setValue] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const id = e.currentTarget.dataset.key as string;
        const name = e.currentTarget.name as keyof Transaction;
        if (id) {
            trans[id] = trans[id] || {};
            (trans[id] as any)[name] = e.currentTarget.value;
        }
        console.log((trans[id] as any)[name]);
        setValue(e.currentTarget.value); // Use currentTarget to reliably access the element
    };

    return (     
        <>
        <table className='table'>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Amount</th>
                </tr>
            </thead>
            <tbody>
                {Object.entries(trans).map((tran) => (
                    <tr id={tran[0]}>
                        <td><TextField variant="outlined" data-key={tran[0]} name="date" id={`date-${tran[0]}`} type="date" size="sm" value={tran[1].dateStr} onChange={handleChange} /></td>
                        <td><TextField variant="outlined" data-key={tran[0]} name="description" id={`description-${tran[0]}`} type="text" size="sm" value={tran[1].description} onChange={handleChange} /></td>
                        <td><TextField variant="outlined" data-key={tran[0]} name="amount" id={`amount-${tran[0]}`} type="number" size="sm" value={tran[1].amountStr} onChange={handleChange} /></td>
                   </tr>
                ))}
            </tbody>
            </table>
        </>
    )
};
export default ExpenseList;