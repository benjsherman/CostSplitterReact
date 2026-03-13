import React, { useState } from 'react'
import { Transactions } from '../models/Transactions'
import { Transaction } from '../models/Transaction';
import { DataGrid, GridActionsCellItem, GridActionsCell, GridDeleteIcon } from '@mui/x-data-grid';
import Button from '@mui/material/Button';
import type { GridColDef, GridRowId, GridRenderCellParams } from '@mui/x-data-grid'; // Use 'import type'
import DeleteIcon from '@mui/icons-material/Delete';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';


interface TransactionsDataProps {
    transactions: Transactions,
    handleAddCallback: (trans) => void;
}

const ActionHandlersContext = React.createContext<
    ((id: GridRowId) => void) | undefined
>(undefined);

function ActionsCell(props: GridRenderCellParams) {
    const setActionRowId = React.useContext(ActionHandlersContext);

    if (!setActionRowId) {
        throw new Error('ActionHandlersContext is empty');
    }

    return (
        <GridActionsCell {...props}>
            <GridActionsCellItem
                label="Delete"
                showInMenu
                icon={<DeleteIcon />}
                onClick={() => setActionRowId(props.id)}
                closeMenuOnClick={false}
            />
        </GridActionsCell>
    );
}

const ExpenseList: React.FC<TransactionsDataProps> = ({ transactions, handleAddCallback }) => {
    const [actionRowId, setActionRowId] = React.useState<GridRowId | null>(null);
    const deleteActiveRow = React.useCallback(
        (rowId: GridRowId) => {
            transactions.removeTransaction(rowId);
            handleAddCallback(Object.assign(Object.create(Object.getPrototypeOf(transactions)), transactions)); // Force a refresh
        }
    )
    const handleAdd = () => {
        transactions.addTransaction(new Transaction(new Date(), "", 0));
        handleAddCallback(Object.assign(Object.create(Object.getPrototypeOf(transactions)), transactions)); // Force a refresh
    };
    const trans = (transactions.transactions) as Record<string, Transaction>;
    const rows = Object.values(trans);
    const handleCloseDialog = React.useCallback(() => {
        setActionRowId(null);
    }, []);

    const handleConfirmDelete = React.useCallback(() => {
        deleteActiveRow(actionRowId!);
        handleCloseDialog();
    }, [actionRowId, deleteActiveRow, handleCloseDialog]);

    const columns: GridColDef<(typeof rows)[number]>[] = [
        {
            field: "",
            type: "action",
            renderCell: (params) => ActionsCell(params)
        },
        {
            field: 'timestamp',
            headerName: 'Date',
            type: "date",
            //width: 150,
            editable: true,
        },
        {
            field: 'description',
            headerName: 'Description',
            //width: 150,
            editable: true,
        },
        {
            field: 'amount',
            headerName: 'Amount',
            type: 'number',
            //width: 110,
            editable: true,
        }
    ];
    function updateRow(updatedRow: Transaction, originalRow: Transaction) {
        trans[updatedRow.id] = new Transaction(updatedRow.timestamp, updatedRow.description, updatedRow.amount)
        handleAddCallback(Object.assign(Object.create(Object.getPrototypeOf(transactions)), transactions)); // Force a refresh
        return updatedRow;
    }

    function handleProcessRowUpdateError(error: any) {
        console.error(error);
    }


    return (
        <>
            <Button variant="contained" onClick={() => handleAdd()}>Add</Button>
            <ActionHandlersContext.Provider value={setActionRowId}>
                <DataGrid rows={rows}
                columns={columns} editMode="row"
                processRowUpdate={(updatedRow, originalRow) => { return updateRow(updatedRow, originalRow); }}
                onProcessRowUpdateError={handleProcessRowUpdateError} />
            </ActionHandlersContext.Provider>

            <Dialog
                open={actionRowId !== null}
                onClose={handleCloseDialog}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">Delete this user?</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        This action cannot be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button onClick={handleConfirmDelete} color="warning" autoFocus>
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
            <div>{transactions.total}</div>
        </>
    )
};
export default ExpenseList;