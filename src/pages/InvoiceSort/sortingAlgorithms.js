const getCompareFn = (direction) => {
    return direction === 'asc'
        ? (a, b) => a.totalValue - b.totalValue
        : (a, b) => b.totalValue - a.totalValue;
};
const assignRanks = (arr) => {
    return arr.map((item, index) => ({ ...item, rank: index + 1 }));
};
// ==========================================
// QUICK SORT
// ==========================================
export const performQuickSort = (arr, direction) => {
    const clone = [...arr];
    const compare = getCompareFn(direction);
    const partition = (low, high) => {
        const pivot = clone[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
            if (compare(clone[j], pivot) < 0) {
                i++;
                [clone[i], clone[j]] = [clone[j], clone[i]];
            }
        }
        [clone[i + 1], clone[high]] = [clone[high], clone[i + 1]];
        return i + 1;
    };
    const sort = (low, high) => {
        if (low < high) {
            const pi = partition(low, high);
            sort(low, pi - 1);
            sort(pi + 1, high);
        }
    };
    sort(0, clone.length - 1);
    return assignRanks(clone);
};
// ==========================================
// MERGE SORT
// ==========================================
export const performMergeSort = (arr, direction) => {
    const compare = getCompareFn(direction);
    const merge = (left, right) => {
        let result = [];
        let i = 0;
        let j = 0;
        while (i < left.length && j < right.length) {
            if (compare(left[i], right[j]) <= 0) {
                result.push(left[i]);
                i++;
            }
            else {
                result.push(right[j]);
                j++;
            }
        }
        return result.concat(left.slice(i)).concat(right.slice(j));
    };
    const sort = (array) => {
        if (array.length <= 1)
            return array;
        const mid = Math.floor(array.length / 2);
        const left = sort(array.slice(0, mid));
        const right = sort(array.slice(mid));
        return merge(left, right);
    };
    return assignRanks(sort([...arr]));
};
// ==========================================
// HEAP SORT
// ==========================================
export const performHeapSort = (arr, direction) => {
    const clone = [...arr];
    const compare = getCompareFn(direction);
    const heapify = (n, i) => {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n && compare(clone[l], clone[largest]) > 0)
            largest = l;
        if (r < n && compare(clone[r], clone[largest]) > 0)
            largest = r;
        if (largest !== i) {
            [clone[i], clone[largest]] = [clone[largest], clone[i]];
            heapify(n, largest);
        }
    };
    const sort = () => {
        const n = clone.length;
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--)
            heapify(n, i);
        for (let i = n - 1; i > 0; i--) {
            [clone[0], clone[i]] = [clone[i], clone[0]];
            heapify(i, 0);
        }
    };
    sort();
    return assignRanks(clone);
};
