import React from 'react';
import Card from '../../components/ui/Card';
import { Database, ShieldCheck, ShieldAlert, Timer } from 'lucide-react';
const PaymentMetrics = ({ metrics }) => {
    const cards = [
        { title: 'Total Transactions', value: metrics.totalTransactions.toLocaleString(), icon: <Database size={20} color="var(--primary-color)"/>, bg: 'rgba(99, 102, 241, 0.1)' },
        { title: 'Verified Payments', value: metrics.verifiedPayments.toLocaleString(), icon: <ShieldCheck size={20} color="var(--success-color)"/>, bg: 'rgba(16, 185, 129, 0.1)' },
        { title: 'Failed Verifications', value: metrics.failedVerifications.toLocaleString(), icon: <ShieldAlert size={20} color="var(--danger-color)"/>, bg: 'rgba(239, 68, 68, 0.1)' },
        { title: 'Average Lookup Time', value: `${metrics.averageLookupTime > 0 ? metrics.averageLookupTime.toFixed(3) : '0.000'} ms`, icon: <Timer size={20} color="var(--text-secondary)"/>, bg: 'var(--bg-tertiary)' },
    ];
    return (<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      {cards.map((m, i) => (<Card key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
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
export default PaymentMetrics;
