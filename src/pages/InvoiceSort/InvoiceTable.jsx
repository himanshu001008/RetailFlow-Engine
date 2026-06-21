import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
const InvoiceTable = ({ invoices }) => {
    const columns = [
        {
            key: 'rank',
            header: 'Rank',
            render: (item) => {
                if (item.rank === 0)
                    return <span style={{ color: 'var(--text-muted)' }}>-</span>;
                let color = 'var(--text-secondary)';
                let weight = 400;
                if (item.rank <= 3) {
                    color = 'var(--warning-color)';
                    weight = 700;
                }
                else if (item.rank <= 10) {
                    color = 'var(--primary-color)';
                    weight = 700;
                }
                return <span style={{ color, fontWeight: weight, fontSize: '1.1rem' }}>#{item.rank}</span>;
            }
        },
        {
            key: 'id',
            header: 'Invoice ID',
            render: (item) => <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{item.id}</span>
        },
        {
            key: 'productName',
            header: 'Product',
            render: (item) => <span style={{ fontWeight: 600 }}>{item.productName}</span>
        },
        { key: 'category', header: 'Category' },
        { key: 'supplier', header: 'Supplier' },
        {
            key: 'quantity',
            header: 'Qty',
            render: (item) => item.quantity.toLocaleString()
        },
        {
            key: 'unitPrice',
            header: 'Unit Price',
            render: (item) => `$${item.unitPrice.toFixed(2)}`
        },
        {
            key: 'totalValue',
            header: 'Total Value',
            render: (item) => {
                // Highlight top 10 values
                const isTop = item.rank > 0 && item.rank <= 10;
                return (<span style={{
                        fontWeight: 700,
                        color: isTop ? 'var(--success-color)' : 'var(--text-primary)',
                        backgroundColor: isTop ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                        padding: isTop ? '0.25rem 0.5rem' : '0',
                        borderRadius: '4px'
                    }}>
            ${item.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>);
            }
        }
    ];
    return (<Card style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-secondary)' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Ranked Invoice Ledger</h2>
        <span className="text-muted" style={{ fontSize: '0.9rem' }}>Showing {invoices.length} records</span>
      </div>
      <DataTable data={invoices} columns={columns} sortKey="rank" sortDirection="asc" onSort={() => { }}/>
    </Card>);
};
export default InvoiceTable;
