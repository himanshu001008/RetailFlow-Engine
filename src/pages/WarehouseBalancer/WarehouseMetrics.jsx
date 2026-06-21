import React from 'react';
import Card from '../../components/ui/Card';
import { PackageOpen, Warehouse, Percent, Trash2, Box } from 'lucide-react';
const WarehouseMetrics = ({ metrics }) => {
    const cards = [
        {
            title: 'Total Warehouses',
            value: metrics.warehousesUsed > 0 ? metrics.warehousesUsed : '-',
            icon: <Warehouse size={20} color="var(--primary-color)"/>,
            bg: 'rgba(99, 102, 241, 0.1)'
        },
        {
            title: 'Total Boxes',
            value: metrics.totalBoxes,
            icon: <PackageOpen size={20} color="var(--success-color)"/>,
            bg: 'rgba(16, 185, 129, 0.1)'
        },
        {
            title: 'Capacity Utilization %',
            value: metrics.warehousesUsed > 0 ? `${metrics.utilizationPercentage.toFixed(1)}%` : '-',
            icon: <Percent size={20} color="var(--warning-color)"/>,
            bg: 'rgba(245, 158, 11, 0.1)'
        },
        {
            title: 'Remaining Space',
            value: metrics.warehousesUsed > 0 ? metrics.totalWastedCapacity : '-',
            icon: <Box size={20} color="#8b5cf6"/>,
            bg: 'rgba(139, 92, 246, 0.1)'
        },
        {
            title: 'Wasted Capacity',
            value: metrics.warehousesUsed > 0 ? metrics.totalWastedCapacity : '-',
            subtitle: 'Unused Volume',
            icon: <Trash2 size={20} color="var(--danger-color)"/>,
            bg: 'rgba(239, 68, 68, 0.1)'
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
export default WarehouseMetrics;
