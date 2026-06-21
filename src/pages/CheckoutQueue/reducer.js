const generateId = () => `REQ-${Math.floor(10000 + Math.random() * 90000)}`;
export const initialQueueState = {
    queue: [],
    processingItem: null,
    history: [],
    totalValueInQueue: 0,
    requestsProcessedToday: 0,
    totalProcessingTime: 0,
    analyticsData: [
        { timestamp: new Date().toLocaleTimeString(), queueLength: 0 }
    ]
};
export const queueReducer = (state, action) => {
    switch (action.type) {
        case 'ENQUEUE': {
            const newItem = {
                ...action.payload,
                id: generateId(),
                arrivalTime: new Date().toISOString(),
                completionTime: null,
                status: 'Pending'
            };
            const newQueue = [...state.queue, newItem]; // Add to rear of array
            return {
                ...state,
                queue: newQueue,
                totalValueInQueue: state.totalValueInQueue + newItem.orderValue,
                history: [newItem, ...state.history] // Prepend for history table
            };
        }
        case 'PROCESS_NEXT': {
            if (state.queue.length === 0 || state.processingItem !== null)
                return state;
            // FIFO: Take from the front (index 0)
            const [frontItem, ...restQueue] = state.queue;
            const processingItem = {
                ...frontItem,
                status: 'Processing'
            };
            // Update history to reflect processing status
            const updatedHistory = state.history.map(item => item.id === processingItem.id ? processingItem : item);
            return {
                ...state,
                queue: restQueue,
                processingItem,
                totalValueInQueue: state.totalValueInQueue - processingItem.orderValue, // Removed from pending queue
                history: updatedHistory
            };
        }
        case 'COMPLETE_CURRENT': {
            if (!state.processingItem)
                return state;
            const completedItem = {
                ...state.processingItem,
                status: 'Completed',
                completionTime: new Date().toISOString()
            };
            // Calculate processing time
            const arrival = new Date(completedItem.arrivalTime).getTime();
            const completion = new Date(completedItem.completionTime).getTime();
            const processingSeconds = Math.max(1, Math.floor((completion - arrival) / 1000));
            const updatedHistory = state.history.map(item => item.id === completedItem.id ? completedItem : item);
            return {
                ...state,
                processingItem: null,
                requestsProcessedToday: state.requestsProcessedToday + 1,
                totalProcessingTime: state.totalProcessingTime + processingSeconds,
                history: updatedHistory
            };
        }
        case 'TICK_ANALYTICS': {
            return {
                ...state,
                analyticsData: [
                    ...state.analyticsData.slice(-19), // Keep last 20 ticks
                    { timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), queueLength: state.queue.length }
                ]
            };
        }
        default:
            return state;
    }
};
