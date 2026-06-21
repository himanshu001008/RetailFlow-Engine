import React, { useReducer, useEffect, useRef } from 'react';
import { mapReducer, initialMapState } from './reducer';
import { generateBFSTraversal, generateDFSTraversal } from './graphAlgorithms';
import NetworkMetricsCard from './NetworkMetrics';
import TraversalControls from './TraversalControls';
import NodeDetailsPanel from './NodeDetailsPanel';
import GraphCanvas from './GraphCanvas';
import GraphProtocolSection from './GraphProtocolSection';
import { useToast } from '../../context/ToastContext';
const SupplierMap = () => {
    const [state, dispatch] = useReducer(mapReducer, initialMapState);
    const { addToast } = useToast();
    const animationIntervalRef = useRef(null);
    // Cleanup intervals on unmount or reset
    useEffect(() => {
        return () => {
            if (animationIntervalRef.current)
                window.clearInterval(animationIntervalRef.current);
        };
    }, []);
    const handleNodeClick = (nodeId) => {
        // Only allow selection if not currently animating a traversal
        if (!state.isTraversing) {
            dispatch({ type: 'SELECT_NODE', payload: nodeId });
        }
    };
    const handleReset = () => {
        if (animationIntervalRef.current)
            window.clearInterval(animationIntervalRef.current);
        dispatch({ type: 'RESET_TRAVERSAL' });
    };
    const animateTraversal = (steps, algo, executionTimeMs) => {
        dispatch({ type: 'START_TRAVERSAL', payload: { algo, executionTimeMs } });
        addToast(`Executing ${algo} Traversal Animation...`, 'info');
        let currentStep = 0;
        // DFS is usually longer, so animate faster
        const speedMs = algo === 'DFS' ? 100 : 300;
        animationIntervalRef.current = window.setInterval(() => {
            if (currentStep >= steps.length) {
                if (animationIntervalRef.current)
                    window.clearInterval(animationIntervalRef.current);
                dispatch({ type: 'END_TRAVERSAL' });
                addToast(`${algo} Traversal Complete!`, 'success');
                return;
            }
            dispatch({ type: 'TRAVERSAL_STEP', payload: steps[currentStep] });
            currentStep++;
        }, speedMs);
    };
    const handleRunBFS = () => {
        if (!state.selectedNodeId)
            return;
        const t0 = performance.now();
        const steps = generateBFSTraversal(state.data, state.selectedNodeId);
        const t1 = performance.now();
        animateTraversal(steps, 'BFS', t1 - t0);
    };
    const handleRunDFS = () => {
        if (!state.selectedNodeId)
            return;
        const t0 = performance.now();
        const steps = generateDFSTraversal(state.data, state.selectedNodeId);
        const t1 = performance.now();
        animateTraversal(steps, 'DFS', t1 - t0);
    };
    return (<div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)' }}>
      
      <div style={{ marginBottom: '1.5rem', flexShrink: 0 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Supplier Map Hub</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Interactive Graph Data Structure visualizing the full supply chain distribution network.</p>
      </div>

      <NetworkMetricsCard metrics={state.metrics}/>
      
      <GraphProtocolSection />

      {/* Main Interactive Area - Graph and Details side-by-side */}
      <div style={{ display: 'flex', gap: '1.5rem', flex: 1, minHeight: 0 }}>
        
        {/* Left Column: Canvas and Controls */}
        <div style={{ flex: 3, display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: 0 }}>
          <TraversalControls state={state} onRunBFS={handleRunBFS} onRunDFS={handleRunDFS} onReset={handleReset}/>
          <div style={{ flex: 1, minHeight: 0 }}>
            <GraphCanvas state={state} onNodeClick={handleNodeClick}/>
          </div>
        </div>

        {/* Right Column: Details Panel */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <NodeDetailsPanel state={state}/>
        </div>

      </div>

    </div>);
};
export default SupplierMap;
