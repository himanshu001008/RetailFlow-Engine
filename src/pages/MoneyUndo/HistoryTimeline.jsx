import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import StatBadge from '../../components/ui/StatBadge';
const HistoryTimeline = ({ history }) => {
    const columns = [
        { key: 'id', header: 'Transaction ID' },
        {
            key: 'action',
            header: 'Action',
            render: (item) => <span style={{ fontWeight: 500 }}>{item.action}</span>
        },
        {
            key: 'amount',
            header: 'Amount',
            render: (item) => (<span style={{ color: item.action.includes('Increase') ? 'var(--success-color)' : 'var(--danger-color)', fontWeight: 600 }}>
          {item.action.includes('Increase') ? '+' : '-'}${item.amount.toLocaleString()}
        </span>)
        },
        {
            key: 'beforeValue',
            header: 'Before',
            render: (item) => `$${item.beforeValue.toLocaleString()}`
        },
        {
            key: 'afterValue',
            header: 'After',
            render: (item) => `$${item.afterValue.toLocaleString()}`
        },
        {
            key: 'timestamp',
            header: 'Timestamp',
            render: (item) => new Date(item.timestamp).toLocaleString()
        },
        {
            key: 'status',
            header: 'Status',
            render: (item) => (<StatBadge trend={item.status === 'Applied' ? 'up' : 'neutral'} value={item.status}/>)
        }
    ];
    return (<Card style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem' }}>History Timeline</h2>
        <span className="text-muted" style={{ fontSize: '0.9rem' }}>Showing {history.length} records</span>
      </div>
      <DataTable data={history} columns={columns} sortKey="timestamp" sortDirection="desc" onSort={() => { }} // No sort needed for ledger, always desc by timestamp visually
    />
    </Card>);
};
export default HistoryTimeline;
