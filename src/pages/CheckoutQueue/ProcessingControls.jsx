import React from 'react';
import Card from '../../components/ui/Card';
import { Play, CheckCheck } from 'lucide-react';
const ProcessingControls = ({ processingItem, isQueueEmpty, onProcessNext, onCompleteCurrent }) => {
    return (<Card style={{ gridColumn: 'span 1' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Processing Engine</h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Active Node</p>
        {processingItem ? (<div className="animate-slide-in-right" style={{ padding: '1.25rem', backgroundColor: 'rgba(245, 158, 11, 0.05)', border: '2px dashed var(--warning-color)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--warning-color)', backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>PROCESSING</span>
              <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{processingItem.id}</span>
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{processingItem.vendorName}</h3>
            <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>${processingItem.orderValue.toLocaleString()}</p>
          </div>) : (<div style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)', border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-muted)' }}>
            Idle Engine. Ready to process.
          </div>)}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button onClick={onProcessNext} disabled={isQueueEmpty || processingItem !== null} style={{ width: '100%', padding: '0.85rem', backgroundColor: (isQueueEmpty || processingItem !== null) ? 'var(--bg-tertiary)' : 'var(--primary-color)', color: (isQueueEmpty || processingItem !== null) ? 'var(--text-muted)' : '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: (isQueueEmpty || processingItem !== null) ? 'not-allowed' : 'pointer' }}>
          <Play size={18}/> Dequeue FRONT & Process
        </button>

        <button onClick={onCompleteCurrent} disabled={processingItem === null} style={{ width: '100%', padding: '0.85rem', backgroundColor: processingItem === null ? 'var(--bg-tertiary)' : 'var(--success-color)', color: processingItem === null ? 'var(--text-muted)' : '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: processingItem === null ? 'not-allowed' : 'pointer' }}>
          <CheckCheck size={18}/> Complete Processing
        </button>
      </div>

    </Card>);
};
export default ProcessingControls;
