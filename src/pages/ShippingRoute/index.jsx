import React, { useReducer } from 'react';
import { shippingReducer, initialShippingState } from './reducer';
import { runDijkstra } from './dijkstra';
import RouteMetrics from './RouteMetrics';
import ControlPanel from './ControlPanel';
import NetworkVisualizer from './NetworkVisualizer';
import PathHistory from './PathHistory';
import DijkstraProtocolSection from './DijkstraProtocolSection';
import { useToast } from '../../context/ToastContext';
const ShippingRoute = () => {
    const [state, dispatch] = useReducer(shippingReducer, initialShippingState);
    const { addToast } = useToast();
    const handleSelectStart = (id) => {
        dispatch({ type: 'SET_START_NODE', payload: id });
    };
    const handleSelectEnd = (id) => {
        dispatch({ type: 'SET_END_NODE', payload: id });
    };
    const handleClear = () => {
        dispatch({ type: 'CLEAR_ROUTE' });
        addToast('Cleared Graph Selections.', 'info');
    };
    const handleGraphNodeClick = (nodeId) => {
        if (!state.selectedStartNode) {
            handleSelectStart(nodeId);
            addToast(`Origin set to ${nodeId}`, 'info');
        }
        else if (!state.selectedEndNode && nodeId !== state.selectedStartNode) {
            handleSelectEnd(nodeId);
            addToast(`Destination set to ${nodeId}`, 'info');
        }
        else {
            // Reset and start over
            handleClear();
            handleSelectStart(nodeId);
            addToast(`Origin set to ${nodeId}`, 'info');
        }
    };
    const handleExecute = () => {
        if (!state.selectedStartNode || !state.selectedEndNode)
            return;
        if (state.selectedStartNode === state.selectedEndNode) {
            addToast('Start and Destination nodes cannot be the same.', 'error');
            return;
        }
        const result = runDijkstra(state.nodes, state.edges, state.selectedStartNode, state.selectedEndNode);
        if (result) {
            dispatch({ type: 'CALCULATE_ROUTE', payload: result });
            addToast(`Dijkstra optimal path found. Cost: $${result.cost}k`, 'success');
        }
        else {
            addToast('No valid path exists between these nodes.', 'error');
        }
    };
    return (<div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Cheapest Shipping Route</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Dynamically calculate the optimal shortest path through the logistics network using Dijkstra's Algorithm.</p>
      </div>

      <RouteMetrics state={state}/>

      <DijkstraProtocolSection />

      <ControlPanel state={state} onSelectStart={handleSelectStart} onSelectEnd={handleSelectEnd} onExecute={handleExecute} onClear={handleClear}/>

      <NetworkVisualizer state={state} onNodeClick={handleGraphNodeClick}/>

      <div style={{ marginTop: '1.5rem' }}>
        <PathHistory history={state.history}/>
      </div>

    </div>);
};
export default ShippingRoute;
