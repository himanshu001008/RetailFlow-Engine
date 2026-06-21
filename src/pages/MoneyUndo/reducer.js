const generateId = () => `TXN-${Math.floor(100000 + Math.random() * 900000)}`;
export const initialMoneyState = {
    currentBalance: 1250000,
    currentCreditLimit: 5000000,
    totalAdjustmentsToday: 0,
    netBalanceChange: 0,
    undoCount: 0,
    stack: [],
    history: [
        {
            id: 'TXN-000001',
            action: 'Increase Balance',
            amount: 1250000,
            beforeValue: 0,
            afterValue: 1250000,
            timestamp: new Date().toISOString(),
            status: 'Applied'
        }
    ],
    trendData: [
        { timestamp: new Date().toLocaleTimeString(), balance: 1250000, creditLimit: 5000000 }
    ]
};
export const moneyReducer = (state, action) => {
    switch (action.type) {
        case 'APPLY_CHANGE': {
            const { action: opAction, amount, reason, notes } = action.payload;
            let newBalance = state.currentBalance;
            let newCreditLimit = state.currentCreditLimit;
            let beforeValue = 0;
            let afterValue = 0;
            if (opAction === 'Increase Balance') {
                beforeValue = state.currentBalance;
                newBalance += amount;
                afterValue = newBalance;
            }
            else if (opAction === 'Decrease Balance') {
                beforeValue = state.currentBalance;
                newBalance -= amount;
                afterValue = newBalance;
            }
            else if (opAction === 'Increase Credit Limit') {
                beforeValue = state.currentCreditLimit;
                newCreditLimit += amount;
                afterValue = newCreditLimit;
            }
            else if (opAction === 'Decrease Credit Limit') {
                beforeValue = state.currentCreditLimit;
                newCreditLimit -= amount;
                afterValue = newCreditLimit;
            }
            const newNode = {
                id: generateId(),
                action: opAction,
                amount,
                reason,
                notes,
                timestamp: new Date().toISOString(),
                user: 'Jane Doe', // Mock user
                prevBalance: state.currentBalance,
                prevCreditLimit: state.currentCreditLimit
            };
            const newHistoryRecord = {
                id: newNode.id,
                action: opAction,
                amount,
                beforeValue,
                afterValue,
                timestamp: newNode.timestamp,
                status: 'Applied'
            };
            return {
                ...state,
                currentBalance: newBalance,
                currentCreditLimit: newCreditLimit,
                totalAdjustmentsToday: state.totalAdjustmentsToday + 1,
                netBalanceChange: state.netBalanceChange + (opAction === 'Increase Balance' ? amount : opAction === 'Decrease Balance' ? -amount : 0),
                stack: [newNode, ...state.stack], // Push to top of stack (index 0)
                history: [newHistoryRecord, ...state.history],
                trendData: [...state.trendData, { timestamp: new Date().toLocaleTimeString(), balance: newBalance, creditLimit: newCreditLimit }]
            };
        }
        case 'UNDO_LAST_CHANGE': {
            if (state.stack.length === 0)
                return state; // Stack is empty
            const [topNode, ...restStack] = state.stack;
            // Find and update the history record
            const updatedHistory = state.history.map(record => record.id === topNode.id ? { ...record, status: 'Undone' } : record);
            // Revert net balance change if it was a balance operation
            let balanceChangeDelta = 0;
            if (topNode.action === 'Increase Balance')
                balanceChangeDelta = -topNode.amount;
            else if (topNode.action === 'Decrease Balance')
                balanceChangeDelta = topNode.amount;
            return {
                ...state,
                currentBalance: topNode.prevBalance,
                currentCreditLimit: topNode.prevCreditLimit,
                undoCount: state.undoCount + 1,
                netBalanceChange: state.netBalanceChange + balanceChangeDelta,
                stack: restStack, // Pop top of stack
                history: updatedHistory,
                trendData: [...state.trendData, { timestamp: new Date().toLocaleTimeString(), balance: topNode.prevBalance, creditLimit: topNode.prevCreditLimit }]
            };
        }
        default:
            return state;
    }
};
