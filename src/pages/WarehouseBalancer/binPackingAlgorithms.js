// Standard capacity for all warehouse bins in this simulation
export const WAREHOUSE_CAPACITY = 100;
const createNewWarehouse = (index) => ({
    id: `WH-${index + 1}`,
    label: `Warehouse ${String.fromCharCode(65 + index)}`, // Warehouse A, B, C...
    maxCapacity: WAREHOUSE_CAPACITY,
    usedCapacity: 0,
    boxes: []
});
const packBoxIntoWarehouse = (wh, box) => {
    wh.boxes.push(box);
    wh.usedCapacity += box.volume;
};
// ==========================================
// FIRST FIT ALGORITHM
// ==========================================
// Iterates through existing bins. Places box in the first bin it fits into.
// If it fits nowhere, creates a new bin.
export const runFirstFit = (boxes) => {
    const warehouses = [];
    boxes.forEach(box => {
        // Attempt to find the first warehouse that can fit this box
        let placed = false;
        for (let i = 0; i < warehouses.length; i++) {
            if (warehouses[i].usedCapacity + box.volume <= warehouses[i].maxCapacity) {
                packBoxIntoWarehouse(warehouses[i], box);
                placed = true;
                break;
            }
        }
        // If it didn't fit anywhere, create a new warehouse
        if (!placed) {
            const newWh = createNewWarehouse(warehouses.length);
            packBoxIntoWarehouse(newWh, box);
            warehouses.push(newWh);
        }
    });
    return { warehouses, remainingBoxes: [] }; // In pure bin packing with infinite bins, no boxes remain
};
// ==========================================
// BEST FIT ALGORITHM
// ==========================================
// Places the box in the bin that will have the LEAST space left over.
// Tries to pack bins as tightly as possible.
export const runBestFit = (boxes) => {
    const warehouses = [];
    boxes.forEach(box => {
        let bestWhIndex = -1;
        let minLeftover = WAREHOUSE_CAPACITY + 1;
        // Find the warehouse with the tightest fit
        for (let i = 0; i < warehouses.length; i++) {
            const leftover = warehouses[i].maxCapacity - (warehouses[i].usedCapacity + box.volume);
            if (leftover >= 0 && leftover < minLeftover) {
                bestWhIndex = i;
                minLeftover = leftover;
            }
        }
        if (bestWhIndex !== -1) {
            packBoxIntoWarehouse(warehouses[bestWhIndex], box);
        }
        else {
            // Create new warehouse if it fits nowhere
            const newWh = createNewWarehouse(warehouses.length);
            packBoxIntoWarehouse(newWh, box);
            warehouses.push(newWh);
        }
    });
    return { warehouses, remainingBoxes: [] };
};
// ==========================================
// FIRST FIT DECREASING (FFD)
// ==========================================
// Sorts boxes in descending order of volume FIRST, then applies First Fit.
// This is typically the most optimal simple heuristic for 1D bin packing.
export const runFirstFitDecreasing = (boxes) => {
    // We must clone the array to avoid mutating the original state order if we want to reset
    const sortedBoxes = [...boxes].sort((a, b) => b.volume - a.volume);
    // Now apply standard First Fit logic on the sorted array
    return runFirstFit(sortedBoxes);
};
