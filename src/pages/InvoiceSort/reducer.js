export const initialInvoiceState = {
    originalInvoices: [],
    displayInvoices: [],
    categoryFilter: 'All',
    supplierFilter: 'All',
    minValueFilter: 0,
    maxValueFilter: 1000000,
    selectedAlgorithm: 'Quick Sort',
    sortDirection: 'desc',
    isSorting: false,
    metrics: {
        totalLines: 0,
        totalValue: 0,
        highestValueItem: null,
        lowestValueItem: null,
    }
};
const calculateMetrics = (invoices) => {
    if (invoices.length === 0) {
        return initialInvoiceState.metrics;
    }
    let totalValue = 0;
    let highest = invoices[0];
    let lowest = invoices[0];
    invoices.forEach(inv => {
        totalValue += inv.totalValue;
        if (inv.totalValue > highest.totalValue)
            highest = inv;
        if (inv.totalValue < lowest.totalValue)
            lowest = inv;
    });
    return {
        totalLines: invoices.length,
        totalValue,
        highestValueItem: highest,
        lowestValueItem: lowest
    };
};
export const invoiceReducer = (state, action) => {
    switch (action.type) {
        case 'SET_INVOICES': {
            return {
                ...state,
                originalInvoices: action.payload,
                displayInvoices: action.payload,
                metrics: calculateMetrics(action.payload)
            };
        }
        case 'SET_FILTER_CATEGORY': {
            return { ...state, categoryFilter: action.payload };
        }
        case 'SET_FILTER_SUPPLIER': {
            return { ...state, supplierFilter: action.payload };
        }
        case 'SET_FILTER_VALUE_RANGE': {
            return {
                ...state,
                minValueFilter: action.payload.min,
                maxValueFilter: action.payload.max
            };
        }
        case 'SET_SORT_ALGORITHM': {
            return { ...state, selectedAlgorithm: action.payload };
        }
        case 'SET_SORT_DIRECTION': {
            return { ...state, sortDirection: action.payload };
        }
        case 'START_SORTING': {
            return { ...state, isSorting: true };
        }
        case 'FINISH_SORTING': {
            return {
                ...state,
                isSorting: false,
                displayInvoices: action.payload,
                metrics: calculateMetrics(action.payload)
            };
        }
        default:
            return state;
    }
};
