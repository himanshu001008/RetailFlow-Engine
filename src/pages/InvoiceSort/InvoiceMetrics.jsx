import React from 'react';
import Card from '../../components/ui/Card';
import { FileText, DollarSign, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
const InvoiceMetrics = ({ metrics }) => {
    const cards = [
        {
            title: 'Total Invoice Lines',
            value: metrics.totalLines.toLocaleString(),
            icon: <FileText size={20} color="var(--primary-color)"/>,
            bg: 'rgba(99, 102, 241, 0.1)'
        },
        {
            title: 'Total Invoice Value',
            value: `$${metrics.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            icon: <DollarSign size={20} color="var(--success-color)"/>,
            bg: 'rgba(16, 185, 129, 0.1)'
        },
        {
            title: 'Highest Value Item',
            value: metrics.highestValueItem ? `$${metrics.highestValueItem.totalValue.toLocaleString()}` : '-',
            subtitle: metrics.highestValueItem?.productName || '',
            icon: <ArrowUpCircle size={20} color="var(--warning-color)"/>,
            bg: 'rgba(245, 158, 11, 0.1)'
        },
        {
            title: 'Lowest Value Item',
            value: metrics.lowestValueItem ? `$${metrics.lowestValueItem.totalValue.toLocaleString()}` : '-',
            subtitle: metrics.lowestValueItem?.productName || '',
            icon: <ArrowDownCircle size={20} color="var(--danger-color)"/>,
            bg: 'rgba(239, 68, 68, 0.1)'
        },
    ];
    return (<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      {cards.map((m, i) => (<Card key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: m.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {m.icon}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{m.title}</p>
            <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{m.value}</p>
            {m.subtitle && (<p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                {m.subtitle}
              </p>)}
          </div>
        </Card>))}
    </div>);
};
export default InvoiceMetrics;
