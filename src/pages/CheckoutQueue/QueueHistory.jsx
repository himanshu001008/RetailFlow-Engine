import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import StatBadge from '../../components/ui/StatBadge';
const QueueHistory = ({ history }) => {
    const columns = [
        { key: 'id', header: 'Request ID' },
        { key: 'vendorName', header: 'Vendor' },
        {
            key: 'orderValue',
            header: 'Order Value',
            render: (item) => <span style={{ fontWeight: 600 }}>${item.orderValue.toLocaleString()}</span>
        },
        {
            key: 'arrivalTime',
            header: 'Arrival Time',
            render: (item) => new Date(item.arrivalTime).toLocaleTimeString()
        },
        {
            key: 'completionTime',
            header: 'Completion Time',
            render: (item) => item.completionTime ? new Date(item.completionTime).toLocaleTimeString() : '-'
        },
        {
            key: 'status',
            header: 'Status',
            render: (item) => {
                let trend = 'neutral';
                if (item.status === 'Completed')
                    trend = 'up';
                if (item.status === 'Pending')
                    trend = 'down';
                return <StatBadge trend={trend} value={item.status}/>;
            }
        }
    ];
    return (<Card style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Queue Ledger History</h2>
        <span className="text-muted" style={{ fontSize: '0.9rem' }}>Showing {history.length} records</span>
      </div>
      <DataTable data={history} columns={columns} sortKey="arrivalTime" sortDirection="desc" onSort={() => { }}/>
    </Card>);
};
export default QueueHistory;
