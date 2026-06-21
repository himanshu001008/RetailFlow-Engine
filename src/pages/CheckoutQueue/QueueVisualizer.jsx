import React from 'react';
import Card from '../../components/ui/Card';
import { ArrowRight, LogOut, LogIn } from 'lucide-react';
const QueueVisualizer = ({ queue }) => {
    return (<Card style={{ gridColumn: 'span 2', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Live FIFO Queue Visualization</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Horizontal data structure flow. Elements enter at the REAR and leave from the FRONT.</p>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', fontWeight: 600, fontSize: '0.85rem' }}>
            <LogOut size={16}/> FRONT (Dequeue)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--warning-color)', fontWeight: 600, fontSize: '0.85rem' }}>
            <LogIn size={16}/> REAR (Enqueue)
          </div>
        </div>
      </div>

      <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '2rem 1rem',
            backgroundColor: 'var(--bg-tertiary)',
            borderRadius: 'var(--radius-md)',
            overflowX: 'auto',
            minHeight: '220px'
        }}>
        {/* FRONT Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', opacity: queue.length ? 1 : 0.3, transition: 'opacity 0.3s' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary-color)', letterSpacing: '1px' }}>FRONT</span>
          <ArrowRight size={24} color="var(--primary-color)"/>
        </div>

        {queue.length === 0 ? (<div style={{ flex: 1, textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Queue is empty. Add a request to see it enter the REAR.
          </div>) : (<div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
            {queue.map((item, index) => (<React.Fragment key={item.id}>
                {/* Arrow between nodes, except before the first one */}
                {index > 0 && <ArrowRight size={20} color="var(--border-color)"/>}
                
                {/* Queue Node */}
                <div className={index === queue.length - 1 ? 'animate-slide-in-right' : ''} style={{
                    minWidth: '220px',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                    boxShadow: 'var(--shadow-sm)',
                    position: 'relative'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{item.id}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary-color)', backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                      {item.priority}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.vendorName}
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      ${item.orderValue.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {new Date(item.arrivalTime).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </React.Fragment>))}
          </div>)}

        {/* REAR Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', opacity: queue.length ? 1 : 0.3, transition: 'opacity 0.3s' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--warning-color)', letterSpacing: '1px' }}>REAR</span>
          <ArrowRight size={24} color="var(--warning-color)"/>
        </div>
      </div>
    </Card>);
};
export default QueueVisualizer;
