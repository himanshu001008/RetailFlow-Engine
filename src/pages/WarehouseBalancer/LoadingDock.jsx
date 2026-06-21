import React from 'react';
import Card from '../../components/ui/Card';
import { LayoutGrid } from 'lucide-react';
const LoadingDock = ({ unallocatedBoxes }) => {
    return (<Card style={{ marginBottom: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px dashed var(--border-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <LayoutGrid size={20} color="var(--text-secondary)"/>
          <h2 style={{ fontSize: '1.1rem', margin: 0, color: 'var(--text-secondary)' }}>Unallocated Loading Dock</h2>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {unallocatedBoxes.length} Boxes Waiting
        </div>
      </div>

      <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            padding: '1rem',
            backgroundColor: 'var(--bg-tertiary)',
            borderRadius: 'var(--radius-md)',
            minHeight: '100px'
        }}>
        {unallocatedBoxes.length === 0 ? (<div style={{ width: '100%', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', alignSelf: 'center' }}>
            Dock is empty. Generate boxes or reset.
          </div>) : (unallocatedBoxes.map(box => (<div key={box.id} style={{
                width: `${Math.max(20, box.volume * 2)}px`,
                height: '40px',
                backgroundColor: box.color,
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid rgba(255,255,255,0.1)',
                opacity: 0.9,
                transition: 'all 0.3s ease'
            }} title={`Cat: ${box.category} | Vol: ${box.volume} | Weight: ${box.weight}`}>
              <span style={{ fontSize: '0.6rem', fontWeight: 600, color: '#fff', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                {box.volume}v
              </span>
            </div>)))}
      </div>
    </Card>);
};
export default LoadingDock;
