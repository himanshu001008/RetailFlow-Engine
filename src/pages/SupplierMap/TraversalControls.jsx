import React from 'react';
import Card from '../../components/ui/Card';
import { Play, RotateCcw } from 'lucide-react';
const TraversalControls = ({ state, onRunBFS, onRunDFS, onReset }) => {
    return (<Card style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Graph Traversal Analytics</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
            Select a starting node on the canvas to animate Breadth-First or Depth-First Search algorithms.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        
        {state.isTraversing && (<span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--warning-color)', backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '0.4rem 0.8rem', borderRadius: '16px', animation: 'pulse 1.5s infinite' }}>
            EXECUTING {state.traversalAlgorithm}...
          </span>)}

        <button onClick={onReset} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <RotateCcw size={18}/> Reset
        </button>
        
        <button onClick={onRunBFS} disabled={!state.selectedNodeId || state.isTraversing} style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: (!state.selectedNodeId || state.isTraversing) ? 'var(--bg-tertiary)' : 'var(--primary-color)',
            color: (!state.selectedNodeId || state.isTraversing) ? 'var(--text-muted)' : '#fff',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            cursor: (!state.selectedNodeId || state.isTraversing) ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s'
        }}>
          <Play size={18}/> Run BFS
        </button>

        <button onClick={onRunDFS} disabled={!state.selectedNodeId || state.isTraversing} style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: (!state.selectedNodeId || state.isTraversing) ? 'var(--bg-tertiary)' : 'var(--success-color)',
            color: (!state.selectedNodeId || state.isTraversing) ? 'var(--text-muted)' : '#fff',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            cursor: (!state.selectedNodeId || state.isTraversing) ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s'
        }}>
          <Play size={18}/> Run DFS
        </button>

      </div>
    </div>

      {/* Traversal Sequence and Execution Time Logger */}
      {state.traversalAlgorithm && (<div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Traversal Sequence log ({state.traversalSequence.length} nodes):</span>
            {state.executionTimeMs !== null && (<span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--success-color)' }}>
                Time Complexity: {state.executionTimeMs.toFixed(3)}ms
              </span>)}
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: '#0f172a', borderRadius: '4px', border: '1px solid var(--border-color)', fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text-primary)', maxHeight: '100px', overflowY: 'auto' }}>
            {state.traversalSequence.map((nodeId, idx) => (<span key={idx}>
                <span style={{ color: 'var(--primary-color)' }}>{nodeId}</span>
                {idx < state.traversalSequence.length - 1 && <span style={{ color: 'var(--text-muted)' }}> → </span>}
              </span>))}
          </div>
        </div>)}
    </Card>);
};
export default TraversalControls;
