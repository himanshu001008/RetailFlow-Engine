import React from 'react';
import Card from '../../components/ui/Card';
import { Package, Users, Activity, AlertTriangle } from 'lucide-react';
const CatalogStats = ({ totalProducts, totalSuppliers, avgReliability, lowStockCount }) => {
    const stats = [
        { title: 'Total Products', value: totalProducts.toLocaleString(), icon: <Package size={20} color="var(--primary-color)"/>, bg: 'rgba(99, 102, 241, 0.1)' },
        { title: 'Total Suppliers', value: totalSuppliers.toLocaleString(), icon: <Users size={20} color="var(--success-color)"/>, bg: 'rgba(16, 185, 129, 0.1)' },
        { title: 'Avg Reliability Score', value: avgReliability.toFixed(1), icon: <Activity size={20} color="var(--primary-color)"/>, bg: 'rgba(99, 102, 241, 0.1)' },
        { title: 'Low Stock Products', value: lowStockCount.toLocaleString(), icon: <AlertTriangle size={20} color="var(--danger-color)"/>, bg: 'rgba(239, 68, 68, 0.1)' },
    ];
    return (<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      {stats.map((s, i) => (<Card key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {s.icon}
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{s.title}</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</p>
          </div>
        </Card>))}
    </div>);
};
export default CatalogStats;
