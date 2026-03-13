import React, { useState } from 'react'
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
    const [trans, setTrans] = useState(new Transactions({}));
  return (
      <>
          <ThemeProvider theme={darkTheme}>
              <CssBaseline />
    <NavAppBar></NavAppBar>
              <ExpenseList transactions={trans} handleAddCallback={setTrans} />
          </ThemeProvider>
    </>
  )
}

export default App
