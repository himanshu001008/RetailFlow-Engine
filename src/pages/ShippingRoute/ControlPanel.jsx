import React from 'react';
import Card from '../../components/ui/Card';
import { Play, RotateCcw, MapPin, Target } from 'lucide-react';
const ControlPanel = ({ state, onSelectStart, onSelectEnd, onExecute, onClear }) => {
    return (<Card style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem' }}>
        
        <div style={{ flex: 1 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            <MapPin size={16}/> Origin Node
          </label>
          <select value={state.selectedStartNode || ''} onChange={(e) => onSelectStart(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
            <option value="" disabled>Select Starting Point...</option>
            {state.nodes.map(n => (<option key={n.id} value={n.id}>{n.label} ({n.id})</option>))}
          </select>
        </div>

        <div style={{ flex: 1 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            <Target size={16}/> Destination Node
          </label>
          <select value={state.selectedEndNode || ''} onChange={(e) => onSelectEnd(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
            <option value="" disabled>Select Destination...</option>
            {state.nodes.map(n => (<option key={n.id} value={n.id}>{n.label} ({n.id})</option>))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={onClear} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', height: '46px' }}>
            <RotateCcw size={18}/> Reset
          </button>
          <button onClick={onExecute} disabled={!state.selectedStartNode || !state.selectedEndNode} style={{
            padding: '0.75rem 2rem',
            backgroundColor: (!state.selectedStartNode || !state.selectedEndNode) ? 'var(--bg-tertiary)' : 'var(--primary-color)',
            color: (!state.selectedStartNode || !state.selectedEndNode) ? 'var(--text-muted)' : '#fff',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            height: '46px',
            cursor: (!state.selectedStartNode || !state.selectedEndNode) ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s'
        }}>
            <Play size={18}/> Execute Dijkstra
          </button>
        </div>

      </div>
    </Card>);
};
export default ControlPanel;
