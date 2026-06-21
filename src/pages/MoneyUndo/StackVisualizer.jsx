import React from 'react';
import Card from '../../components/ui/Card';
import { Layers, ArrowRight } from 'lucide-react';
const StackVisualizer = ({ stack }) => {
    return (<Card style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Layers size={20} color="var(--primary-color)"/>
        <h2 style={{ fontSize: '1.2rem' }}>LIFO Stack Visualization</h2>
      </div>
      
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        Operations are stored here. Undoing removes the <strong>top</strong> node (Last-In, First-Out).
      </p>

      <div style={{
            flex: 1,
            backgroundColor: 'var(--bg-tertiary)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            overflowY: 'auto',
            maxHeight: '400px'
        }}>
        {stack.length === 0 ? (<div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            Stack is empty.
          </div>) : (stack.map((node, index) => (<div key={node.id} className={index === 0 ? 'animate-slide-in' : ''} style={{
                backgroundColor: 'var(--bg-secondary)',
                border: index === 0 ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem',
                position: 'relative',
                boxShadow: index === 0 ? 'var(--shadow-md)' : 'none',
                opacity: index > 4 ? 0.5 : 1,
                display: 'flex',
                gap: '1rem',
                alignItems: 'center'
            }}>
              {index === 0 && (<div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '-30px', display: 'flex', alignItems: 'center', color: 'var(--primary-color)' }}>
                  <ArrowRight size={24} className="animate-slide-in"/>
                </div>)}
              {index === 0 && (<span style={{ position: 'absolute', top: '-12px', right: '10px', backgroundColor: 'var(--primary-color)', color: '#fff', fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: 700, letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  TOP OF STACK
                </span>)}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{node.action}</span>
                  <span style={{ fontWeight: 700, color: node.action.includes('Increase') ? 'var(--success-color)' : 'var(--danger-color)' }}>
                    {node.action.includes('Increase') ? '+' : '-'}${node.amount.toLocaleString()}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>Txn: {node.id.split('-')[1]} | User: {node.user}</span>
                  <span>{new Date(node.timestamp).toLocaleTimeString()}</span>
                </div>
              </div>
            </div>)))}
      </div>
    </Card>);
};
export default StackVisualizer;
