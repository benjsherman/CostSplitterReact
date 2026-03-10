import { useState } from 'react'
import './App.css'
import { Transactions } from './models/Transactions'
import { Transaction } from './models/Transaction'
import ExpenseList from './components/ExpenseList'
import NavAppBar from './components/NavAppBar'
import Button from '@mui/material/Button'; import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';


interface AppState {
    total: string;
    trans: Transactions;
}
const darkTheme = createTheme({
    palette: {
        mode: 'dark',
    },
});
function App() {
    const [trans, setTrans] = useState(new Transactions([]));
    const handleAdd = () => {
        trans.addTransaction(new Transaction(new Date(), "test", 10));
        setTrans(Object.assign(Object.create(Object.getPrototypeOf(trans)), trans)); // Force a refresh
    };

  return (
      <>

          <ThemeProvider theme={darkTheme}>
              <CssBaseline />
    <NavAppBar></NavAppBar>
          <div className="card">
              <Button variant="contained" onClick={() =>  handleAdd()}>
          total is {trans.total}
              </Button>
              <ExpenseList transactions={trans} />
           </div>
          </ThemeProvider>
    </>
  )
}

export default App
