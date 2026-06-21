import React from 'react';
import Card from '../../components/ui/Card';
import { Route, MapPin, Truck, Timer } from 'lucide-react';
const RouteMetrics = ({ state }) => {
    const cards = [
        {
            title: 'Optimal Logistics Cost',
            value: state.currentTotalCost > 0 ? `$${state.currentTotalCost}k` : '-',
            icon: <Route size={20} color="var(--primary-color)"/>,
            bg: 'rgba(99, 102, 241, 0.1)'
        },
        {
            title: 'Nodes Traversed',
            value: state.activePathNodeIds.length > 0 ? state.activePathNodeIds.length : '-',
            icon: <MapPin size={20} color="var(--success-color)"/>,
            bg: 'rgba(16, 185, 129, 0.1)'
        },
        {
            title: 'Edges (Connections)',
            value: state.activePathEdgeIds.length > 0 ? state.activePathEdgeIds.length : '-',
            icon: <Truck size={20} color="var(--warning-color)"/>,
            bg: 'rgba(245, 158, 11, 0.1)'
        },
        {
            title: 'Complexity Guarantee',
            value: 'O(V²)',
            subtitle: 'Dijkstra Algorithm',
            icon: <Timer size={20} color="var(--text-secondary)"/>,
            bg: 'var(--bg-tertiary)'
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
export default RouteMetrics;
