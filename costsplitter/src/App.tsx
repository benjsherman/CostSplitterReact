import { useState } from 'react'
import Button from 'react-bootstrap/Button'
import './App.css'
import { Transactions } from './models/Transactions'
import { Transaction } from './models/Transaction'
import ExpenseList from './components/ExpenseList.tsx'
interface AppState {
    total: string;
    trans: Transactions;
}

function App() {
    const [trans, setTrans] = useState(new Transactions([]));
    const handleAdd = () => {
        trans.addTransaction(new Transaction(new Date(), "test", 10));
        setTrans(Object.assign(Object.create(Object.getPrototypeOf(trans)), trans)); // Force a refresh
    };

  return (
    <>
          <div className="card">
              <Button onClick={() =>  handleAdd()}>
          total is {trans.total}
              </Button>
              <ExpenseList transactions={trans} />
      </div>
    </>
  )
}

export default App
