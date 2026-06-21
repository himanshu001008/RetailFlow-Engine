import React from 'react';
import Card from '../../components/ui/Card';
import { Search, Hash, Zap, CheckCircle2, XCircle, AlertCircle, Timer } from 'lucide-react';
const ResultCard = ({ result }) => {
    if (!result) {
        return (<Card style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', minHeight: '300px' }}>
        <Search size={48} style={{ marginBottom: '1rem', opacity: 0.5 }}/>
        <p>No active search.</p>
        <p style={{ fontSize: '0.85rem' }}>Enter an authorization code to verify payment.</p>
      </Card>);
    }
    const { transaction, searchedCode, lookupTimeMs, bucketId, isValid } = result;
    let statusColor = 'var(--text-muted)';
    let StatusIcon = AlertCircle;
    if (isValid && transaction) {
        if (transaction.status === 'Verified') {
            statusColor = 'var(--success-color)';
            StatusIcon = CheckCircle2;
        }
        else if (transaction.status === 'Invalid') {
            statusColor = 'var(--danger-color)';
            StatusIcon = XCircle;
        }
        else if (transaction.status === 'Pending') {
            statusColor = 'var(--warning-color)';
            StatusIcon = AlertCircle;
        }
    }
    else {
        statusColor = 'var(--danger-color)';
        StatusIcon = XCircle;
    }
    return (<Card style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Verification Result</h2>
      
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: `1px solid ${statusColor}` }}>
          <StatusIcon size={32} color={statusColor}/>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: statusColor, margin: 0 }}>
              {isValid && transaction ? transaction.status : 'Not Found'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, fontFamily: 'monospace' }}>
              CODE: {searchedCode}
            </p>
          </div>
        </div>

        {isValid && transaction && (<div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Vendor</span>
              <span style={{ fontWeight: 600 }}>{transaction.vendorName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Transaction ID</span>
              <span style={{ fontWeight: 600, fontFamily: 'monospace' }}>{transaction.transactionId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Amount</span>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>${transaction.amount.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Date</span>
              <span style={{ fontSize: '0.9rem' }}>{new Date(transaction.date).toLocaleDateString()}</span>
            </div>
          </div>)}
      </div>

      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-color)' }}>
        <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Performance Metrics</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', textAlign: 'center' }}>
          <div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}><Timer size={16} style={{ margin: '0 auto' }}/></div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Lookup Time</div>
            <div style={{ fontWeight: 700, color: 'var(--primary-color)' }}>{lookupTimeMs.toFixed(3)} ms</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}><Zap size={16} style={{ margin: '0 auto' }}/></div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Complexity</div>
            <div style={{ fontWeight: 700, color: 'var(--success-color)' }}>O(1)</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}><Hash size={16} style={{ margin: '0 auto' }}/></div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Bucket Index</div>
            <div style={{ fontWeight: 700, fontFamily: 'monospace' }}>#{bucketId}</div>
          </div>
        </div>
      </div>

    </Card>);
};
export default ResultCard;
