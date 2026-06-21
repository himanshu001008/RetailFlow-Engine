import { initialNodes, initialEdges } from './graphData';
export const initialShippingState = {
    nodes: initialNodes,
    edges: initialEdges,
    selectedStartNode: null,
    selectedEndNode: null,
    activePathEdgeIds: [],
    activePathNodeIds: [],
    currentTotalCost: 0,
    history: []
};
const generateId = () => `RTE-${Math.floor(1000 + Math.random() * 9000)}`;
export const shippingReducer = (state, action) => {
    switch (action.type) {
        case 'SET_START_NODE': {
            // Auto-clear path if start node changes
            return {
                ...state,
                selectedStartNode: action.payload,
                activePathEdgeIds: [],
                activePathNodeIds: [],
                currentTotalCost: 0
            };
        }
        case 'SET_END_NODE': {
            // Auto-clear path if end node changes
            return {
                ...state,
                selectedEndNode: action.payload,
                activePathEdgeIds: [],
                activePathNodeIds: [],
                currentTotalCost: 0
            };
        }
        case 'CALCULATE_ROUTE': {
            if (!state.selectedStartNode || !state.selectedEndNode)
                return state;
            const newRecord = {
                id: generateId(),
                startNode: state.selectedStartNode,
                endNode: state.selectedEndNode,
                totalCost: action.payload.cost,
                pathLength: action.payload.activePathEdgeIds.length,
                timestamp: new Date().toISOString()
            };
            return {
                ...state,
                activePathEdgeIds: action.payload.activePathEdgeIds,
                activePathNodeIds: action.payload.activePathNodeIds,
                currentTotalCost: action.payload.cost,
                history: [newRecord, ...state.history]
            };
        }
        case 'CLEAR_ROUTE': {
            return {
                ...state,
                selectedStartNode: null,
                selectedEndNode: null,
                activePathEdgeIds: [],
                activePathNodeIds: [],
                currentTotalCost: 0
            };
        }
        default:
            return state;
    }
};
