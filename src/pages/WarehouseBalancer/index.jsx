import React, { useReducer } from 'react';
import { balancerReducer, initialBalancerState } from './reducer';
import { runFirstFit, runBestFit, runFirstFitDecreasing } from './binPackingAlgorithms';
import WarehouseMetrics from './WarehouseMetrics';
import ControlPanel from './ControlPanel';
import LoadingDock from './LoadingDock';
import WarehouseVisualizer from './WarehouseVisualizer';
import WarehouseAnalytics from './WarehouseAnalytics';
import BinPackingProtocolSection from './BinPackingProtocolSection';
import { useToast } from '../../context/ToastContext';
const generateRandomBoxes = (count) => {
    const categories = [
        { name: 'Electronics', color: '#3b82f6' },
        { name: 'Apparel', color: '#ec4899' },
        { name: 'Food', color: '#10b981' },
        { name: 'Fragile', color: '#f59e0b' }
    ];
    return Array.from({ length: count }, () => {
        // Generate volume heavily weighted towards smaller/medium boxes, with occasional large ones
        const rand = Math.random();
        let volume = 0;
        if (rand < 0.5)
            volume = Math.floor(Math.random() * 20) + 10; // 10-30
        else if (rand < 0.8)
            volume = Math.floor(Math.random() * 30) + 30; // 30-60
        else
            volume = Math.floor(Math.random() * 35) + 60; // 60-95
        const cat = categories[Math.floor(Math.random() * categories.length)];
        return {
            id: `BX-${Math.floor(10000 + Math.random() * 90000)}`,
            volume,
            weight: Math.floor(volume * 1.5),
            priority: Math.random() > 0.8 ? 'High' : 'Normal',
            category: cat.name,
            color: cat.color
        };
    });
};
const WarehouseBalancer = () => {
    const [state, dispatch] = useReducer(balancerReducer, initialBalancerState);
    const { addToast } = useToast();
    const handleGenerateRandom = () => {
        const boxes = generateRandomBoxes(20);
        dispatch({ type: 'GENERATE_RANDOM_BOXES', payload: boxes });
        addToast('20 new cargo boxes arrived at Loading Dock', 'info');
    };
    const handleReset = () => {
        dispatch({ type: 'RESET' });
        addToast('Cleared all warehouses and unallocated boxes', 'info');
    };
    const handleOptimize = () => {
        if (state.unallocatedBoxes.length === 0) {
            addToast('No boxes in loading dock to allocate.', 'error');
            return;
        }
        // Run all 3 for comparison panel
        const algorithms = [
            { name: 'First Fit', func: runFirstFit },
            { name: 'Best Fit', func: runBestFit },
            { name: 'First Fit Decreasing', func: runFirstFitDecreasing }
        ];
        const comparisons = algorithms.map(algo => {
            const t0 = performance.now();
            const res = algo.func(state.unallocatedBoxes);
            const t1 = performance.now();
            const totalUsed = res.warehouses.reduce((sum, wh) => sum + wh.usedCapacity, 0);
            const totalCap = res.warehouses.length * 100; // WAREHOUSE_CAPACITY
            return {
                algorithm: algo.name,
                executionTimeMs: t1 - t0,
                utilizationPercentage: totalCap > 0 ? (totalUsed / totalCap) * 100 : 0,
                warehousesUsed: res.warehouses.length
            };
        });
        // Extract the primary result
        const primaryAlgo = algorithms.find(a => a.name === state.selectedAlgorithm);
        const result = primaryAlgo.func(state.unallocatedBoxes);
        dispatch({ type: 'ALLOCATE_BOXES', payload: { ...result, comparisons } });
        addToast(`${state.selectedAlgorithm} allocation completed in ${comparisons.find(c => c.algorithm === state.selectedAlgorithm)?.executionTimeMs.toFixed(2)}ms.`, 'success');
    };
    return (<div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Warehouse Loading Balancer</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Optimize warehouse space utilization and container loading using classic Bin Packing Greedy Algorithms.</p>
      </div>

      <WarehouseMetrics metrics={state.metrics}/>

      <BinPackingProtocolSection />

      <ControlPanel selectedAlgorithm={state.selectedAlgorithm} isAllocated={state.isAllocated} onAlgorithmSelect={(algo) => dispatch({ type: 'SET_ALGORITHM', payload: algo })} onGenerateRandom={handleGenerateRandom} onOptimize={handleOptimize} onReset={handleReset}/>

      {/* Grid Layout for the visualizer section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <LoadingDock unallocatedBoxes={state.unallocatedBoxes}/>
        <WarehouseVisualizer warehouses={state.activeWarehouses} isAllocated={state.isAllocated}/>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <WarehouseAnalytics warehouses={state.activeWarehouses} isAllocated={state.isAllocated} comparisons={state.comparisons}/>
      </div>

    </div>);
};
export default WarehouseBalancer;
