import React from 'react';
import Card from '../../components/ui/Card';
import { ShoppingCart, ServerCog, CheckSquare, DollarSign } from 'lucide-react';
const QueueMetrics = ({ state }) => {
    const metrics = [
        { title: 'Pending Requests', value: state.queue.length, icon: <ShoppingCart size={20} color="var(--primary-color)"/>, bg: 'rgba(99, 102, 241, 0.1)' },
        { title: 'Processing Now', value: state.processingItem ? '1' : '0', icon: <ServerCog size={20} color="var(--warning-color)"/>, bg: 'rgba(245, 158, 11, 0.1)' },
        { title: 'Completed Requests', value: state.requestsProcessedToday, icon: <CheckSquare size={20} color="var(--success-color)"/>, bg: 'rgba(16, 185, 129, 0.1)' },
        { title: 'Total Queue Value', value: `$${state.totalValueInQueue.toLocaleString()}`, icon: <DollarSign size={20} color="var(--text-secondary)"/>, bg: 'var(--bg-tertiary)' },
    ];
    return (<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      {metrics.map((m, i) => (<Card key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: m.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {m.icon}
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{m.title}</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{m.value}</p>
          </div>
        </Card>))}
    </div>);
};
export default QueueMetrics;
