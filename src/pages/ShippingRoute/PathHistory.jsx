import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
const PathHistory = ({ history }) => {
    const columns = [
        {
            key: 'timestamp',
            header: 'Calculation Time',
            render: (item) => new Date(item.timestamp).toLocaleTimeString()
        },
        {
            key: 'id',
            header: 'Route ID',
            render: (item) => <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{item.id}</span>
        },
        {
            key: 'startNode',
            header: 'Origin',
            render: (item) => <span style={{ fontWeight: 600 }}>{item.startNode}</span>
        },
        {
            key: 'endNode',
            header: 'Destination',
            render: (item) => <span style={{ fontWeight: 600 }}>{item.endNode}</span>
        },
        {
            key: 'pathLength',
            header: 'Edges Traversed',
            render: (item) => <span style={{ color: 'var(--warning-color)' }}>{item.pathLength}</span>
        },
        {
            key: 'totalCost',
            header: 'Total Optimal Cost',
            render: (item) => <span style={{ fontWeight: 700, color: 'var(--success-color)' }}>${item.totalCost}k</span>
        }
    ];
    return (<Card style={{ padding: 0, overflow: 'hidden', gridColumn: 'span 2' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Calculated Route Ledger</h2>
        <span className="text-muted" style={{ fontSize: '0.9rem' }}>Showing {history.length} historical paths</span>
      </div>
      <DataTable data={history} columns={columns} sortKey="timestamp" sortDirection="desc" onSort={() => { }}/>
    </Card>);
};
export default PathHistory;
