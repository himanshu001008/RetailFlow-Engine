import React from 'react';
import Card from '../../components/ui/Card';
import { Network, Link, Component, Activity } from 'lucide-react';
const NetworkMetricsCard = ({ metrics }) => {
    const cards = [
        {
            title: 'Total Nodes',
            value: metrics.totalNodes,
            icon: <Network size={20} color="var(--primary-color)"/>,
            bg: 'rgba(99, 102, 241, 0.1)'
        },
        {
            title: 'Total Connections (Edges)',
            value: metrics.totalConnections,
            icon: <Link size={20} color="var(--warning-color)"/>,
            bg: 'rgba(245, 158, 11, 0.1)'
        },
        {
            title: 'Connected Components',
            value: metrics.connectedComponents,
            subtitle: metrics.connectedComponents === 1 ? 'Fully Connected Graph' : 'Fragmented Network',
            icon: <Component size={20} color="var(--success-color)"/>,
            bg: 'rgba(16, 185, 129, 0.1)'
        },
        {
            title: 'Network Health Score',
            value: `${metrics.networkHealthScore}/100`,
            icon: <Activity size={20} color={metrics.networkHealthScore > 80 ? 'var(--success-color)' : 'var(--warning-color)'}/>,
            bg: metrics.networkHealthScore > 80 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)'
        },
    ];
    return (<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      {cards.map((m, i) => (<Card key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: m.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {m.icon}
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{m.title}</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{m.value}</p>
            {m.subtitle && (<p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {m.subtitle}
              </p>)}
          </div>
        </Card>))}
    </div>);
};
export default NetworkMetricsCard;
