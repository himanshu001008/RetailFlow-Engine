import React from 'react';
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
function DataTable({ data, columns, sortKey, sortDirection, onSort, onRowClick, isLoading = false }) {
    if (isLoading) {
        return (<div style={{ width: '100%', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              {columns.map(col => <th key={col.key} style={{ padding: '1rem' }}>{col.header}</th>)}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (<tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                {columns.map(col => (<td key={col.key} style={{ padding: '1rem' }}>
                    <div style={{ height: '20px', width: '80%', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', animation: 'pulse 1.5s infinite' }}/>
                  </td>))}
              </tr>))}
          </tbody>
        </table>
      </div>);
    }
    if (data.length === 0) {
        return (<div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        No results found.
      </div>);
    }
    return (<div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
            {columns.map(col => (<th key={col.key} style={{
                padding: '1rem',
                fontWeight: 600,
                cursor: col.sortable ? 'pointer' : 'default',
                userSelect: 'none'
            }} onClick={() => col.sortable && onSort(col.key)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {col.header}
                  {col.sortable && (<span style={{ color: sortKey === col.key ? 'var(--primary-color)' : 'var(--text-muted)' }}>
                      {sortKey !== col.key ? <ArrowUpDown size={14}/> :
                    sortDirection === 'asc' ? <ArrowUp size={14}/> : <ArrowDown size={14}/>}
                    </span>)}
                </div>
              </th>))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (<tr key={item.id} onClick={() => onRowClick && onRowClick(item)} style={{
                borderBottom: '1px solid var(--border-color)',
                cursor: onRowClick ? 'pointer' : 'default',
                transition: 'background-color 0.2s',
                backgroundColor: idx % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.01)'
            }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.01)'}>
              {columns.map(col => (<td key={col.key} style={{ padding: '1rem', color: 'var(--text-primary)' }}>
                  {col.render ? col.render(item) : String(item[col.key])}
                </td>))}
            </tr>))}
        </tbody>
      </table>
    </div>);
}
export default DataTable;
