export const initialPaymentState = {
    searchResult: null,
    history: [],
    metrics: {
        totalTransactions: 10002, // 10000 + 2 demo ones
        verifiedPayments: 6700, // Approximate mock initial values
        failedVerifications: 0,
        totalLookups: 0,
        averageLookupTime: 0
    }
};
const generateId = () => `SRCH-${Math.floor(1000 + Math.random() * 9000)}`;
export const paymentReducer = (state, action) => {
    switch (action.type) {
        case 'PERFORM_SEARCH': {
            const { authCode, transaction, lookupTimeMs, bucketId } = action.payload;
            const isValid = !!transaction;
            let resultStatus = 'Not Found';
            if (isValid) {
                resultStatus = transaction.status;
            }
            const searchRecord = {
                id: generateId(),
                searchedCode: authCode,
                timestamp: new Date().toISOString(),
                result: resultStatus,
                lookupDuration: lookupTimeMs
            };
            const newHistory = [searchRecord, ...state.history];
            // Update metrics
            const newTotalLookups = state.metrics.totalLookups + 1;
            const newTotalTime = (state.metrics.averageLookupTime * state.metrics.totalLookups) + lookupTimeMs;
            const newAvgTime = newTotalTime / newTotalLookups;
            let newFailed = state.metrics.failedVerifications;
            if (!isValid || resultStatus === 'Invalid') {
                newFailed += 1;
            }
            return {
                ...state,
                searchResult: {
                    transaction: transaction || null,
                    searchedCode: authCode,
                    lookupTimeMs,
                    bucketId,
                    isValid
                },
                history: newHistory,
                metrics: {
                    ...state.metrics,
                    totalLookups: newTotalLookups,
                    averageLookupTime: newAvgTime,
                    failedVerifications: newFailed
                }
            };
        }
        case 'CLEAR_SEARCH': {
            return {
                ...state,
                searchResult: null
            };
        }
        default:
            return state;
    }
};
