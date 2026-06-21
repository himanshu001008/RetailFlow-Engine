import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import StatBadge from '../../components/ui/StatBadge';
const SearchHistory = ({ history }) => {
    const columns = [
        {
            key: 'timestamp',
            header: 'Search Time',
            render: (item) => new Date(item.timestamp).toLocaleTimeString()
        },
        {
            key: 'searchedCode',
            header: 'Authorization Code',
            render: (item) => <span style={{ fontFamily: 'monospace' }}>{item.searchedCode}</span>
        },
        {
            key: 'result',
            header: 'Result',
            render: (item) => {
                let trend = 'neutral';
                if (item.result === 'Verified')
                    trend = 'up';
                if (item.result === 'Invalid' || item.result === 'Not Found')
                    trend = 'down';
                return <StatBadge trend={trend} value={item.result}/>;
            }
        },
        {
            key: 'lookupDuration',
            header: 'Lookup Duration',
            render: (item) => <span style={{ color: 'var(--text-secondary)' }}>{item.lookupDuration.toFixed(3)} ms</span>
        }
    ];
    return (<Card style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Verification History</h2>
        <span className="text-muted" style={{ fontSize: '0.9rem' }}>Showing {history.length} searches</span>
      </div>
      <DataTable data={history} columns={columns} sortKey="timestamp" sortDirection="desc" onSort={() => { }}/>
    </Card>);
};
export default SearchHistory;
