import React, { useReducer, useEffect, useCallback } from 'react';
import { invoiceReducer, initialInvoiceState } from './reducer';
import { generateInvoiceRecords } from './mockData';
import { performQuickSort, performMergeSort, performHeapSort } from './sortingAlgorithms';
import InvoiceMetrics from './InvoiceMetrics';
import ControlPanel from './ControlPanel';
import SortingVisualizer from './SortingVisualizer';
import InvoiceTable from './InvoiceTable';
import InvoiceAnalytics from './InvoiceAnalytics';
import SortingProtocolSection from './SortingProtocolSection';
import { useToast } from '../../context/ToastContext';
const InvoiceSort = () => {
    const [state, dispatch] = useReducer(invoiceReducer, initialInvoiceState);
    const { addToast } = useToast();
    // Load mock data on mount
    useEffect(() => {
        const data = generateInvoiceRecords();
        dispatch({ type: 'SET_INVOICES', payload: data });
    }, []);
    // Wrap the actual sorting execution in a useCallback
    const executeSort = useCallback((invoices, algo, dir) => {
        const t0 = performance.now();
        let sorted = [...invoices];
        switch (algo) {
            case 'Quick Sort':
                sorted = performQuickSort(sorted, dir);
                break;
            case 'Merge Sort':
                sorted = performMergeSort(sorted, dir);
                break;
            case 'Heap Sort':
                sorted = performHeapSort(sorted, dir);
                break;
        }
        const t1 = performance.now();
        dispatch({ type: 'FINISH_SORTING', payload: sorted });
        addToast(`${algo} completed in ${(t1 - t0).toFixed(2)}ms.`, 'success');
    }, [addToast]);
    const handleExecuteSort = () => {
        if (state.displayInvoices.length === 0) {
            addToast('No data to sort. Please check your filters.', 'error');
            return;
        }
        dispatch({ type: 'START_SORTING' });
        // We use setTimeout to allow the React UI to update to 'isSorting: true'
        // and render the visualizer animation before the main thread is blocked by sorting.
        // In a real app, heavy sorting would be done in a Web Worker.
        setTimeout(() => {
            // For visual effect, let the animation run for 1.2 seconds minimum before finishing
            setTimeout(() => {
                executeSort(state.displayInvoices, state.selectedAlgorithm, state.sortDirection);
            }, 1200);
        }, 50);
    };
    // Re-apply filters whenever original data or filters change
    useEffect(() => {
        if (state.originalInvoices.length > 0 && !state.isSorting) {
            const filtered = state.originalInvoices.filter(inv => {
                const passCat = state.categoryFilter === 'All' || inv.category === state.categoryFilter;
                const passSup = state.supplierFilter === 'All' || inv.supplier === state.supplierFilter;
                const passMin = inv.totalValue >= state.minValueFilter;
                const passMax = inv.totalValue <= state.maxValueFilter;
                return passCat && passSup && passMin && passMax;
            });
            // We do not auto-sort when filters change, we just reset the view. User must explicitly click "Execute Sort" to rank them.
            // We'll dispatch a modified Finish Sorting just to update the display
            dispatch({ type: 'FINISH_SORTING', payload: filtered.map(i => ({ ...i, rank: 0 })) });
        }
    }, [state.categoryFilter, state.supplierFilter, state.minValueFilter, state.maxValueFilter, state.originalInvoices]);
    return (<div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Invoice Value Sorter</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Rank invoice product lines based on total financial value using advanced sorting algorithms.</p>
      </div>

      <InvoiceMetrics metrics={state.metrics}/>

      <SortingProtocolSection />

      <ControlPanel state={state} onFilterCategory={(cat) => dispatch({ type: 'SET_FILTER_CATEGORY', payload: cat })} onFilterSupplier={(sup) => dispatch({ type: 'SET_FILTER_SUPPLIER', payload: sup })} onAlgorithmSelect={(algo) => dispatch({ type: 'SET_SORT_ALGORITHM', payload: algo })} onSortDirection={(dir) => dispatch({ type: 'SET_SORT_DIRECTION', payload: dir })} onExecuteSort={handleExecuteSort}/>

      <SortingVisualizer isSorting={state.isSorting} algorithm={state.selectedAlgorithm} sampleData={state.displayInvoices}/>

      <InvoiceAnalytics invoices={state.displayInvoices}/>

      <InvoiceTable invoices={state.displayInvoices}/>

    </div>);
};
export default InvoiceSort;
