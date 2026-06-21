import { WAREHOUSE_CAPACITY } from './binPackingAlgorithms';
const computeMetrics = (unallocated, warehouses) => {
    const totalBoxes = unallocated.length + warehouses.reduce((sum, wh) => sum + wh.boxes.length, 0);
    const warehousesUsed = warehouses.length;
    const totalUsedCapacity = warehouses.reduce((sum, wh) => sum + wh.usedCapacity, 0);
    const totalMaxCapacity = warehousesUsed * WAREHOUSE_CAPACITY;
    const totalWastedCapacity = totalMaxCapacity - totalUsedCapacity;
    const utilizationPercentage = totalMaxCapacity > 0 ? (totalUsedCapacity / totalMaxCapacity) * 100 : 0;
    return {
        totalBoxes,
        unallocatedBoxes: unallocated.length,
        warehousesUsed,
        totalUsedCapacity,
        totalWastedCapacity,
        utilizationPercentage
    };
};
export const initialBalancerState = {
    unallocatedBoxes: [],
    activeWarehouses: [],
    selectedAlgorithm: 'First Fit Decreasing', // Default to the usually most optimal
    isAllocated: false,
    metrics: computeMetrics([], []),
    comparisons: []
};
export const balancerReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_BOX': {
            // If we are already allocated, adding a box drops it into the unallocated pile
            // and sets isAllocated to false, prompting the user to re-optimize.
            // However, for this UI, we might just want to completely reset the warehouses
            // to keep it clean. Let's dump everything back to the dock.
            let allBoxes = [...state.unallocatedBoxes, action.payload];
            state.activeWarehouses.forEach(wh => {
                allBoxes = [...allBoxes, ...wh.boxes];
            });
            return {
                ...state,
                unallocatedBoxes: allBoxes,
                activeWarehouses: [],
                isAllocated: false,
                metrics: computeMetrics(allBoxes, [])
            };
        }
        case 'GENERATE_RANDOM_BOXES': {
            let allBoxes = [...state.unallocatedBoxes, ...action.payload];
            state.activeWarehouses.forEach(wh => {
                allBoxes = [...allBoxes, ...wh.boxes];
            });
            return {
                ...state,
                unallocatedBoxes: allBoxes,
                activeWarehouses: [],
                isAllocated: false,
                metrics: computeMetrics(allBoxes, [])
            };
        }
        case 'SET_ALGORITHM': {
            return {
                ...state,
                selectedAlgorithm: action.payload
            };
        }
        case 'ALLOCATE_BOXES': {
            return {
                ...state,
                unallocatedBoxes: action.payload.remainingBoxes,
                activeWarehouses: action.payload.warehouses,
                isAllocated: true,
                metrics: computeMetrics(action.payload.remainingBoxes, action.payload.warehouses),
                comparisons: action.payload.comparisons
            };
        }
        case 'RESET': {
            return {
                ...initialBalancerState,
                selectedAlgorithm: state.selectedAlgorithm
            };
        }
        default:
            return state;
    }
};
