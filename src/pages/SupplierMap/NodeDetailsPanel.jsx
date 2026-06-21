import React from 'react';
import Card from '../../components/ui/Card';
import { Info, Box, Activity, Database } from 'lucide-react';
const NodeDetailsPanel = ({ state }) => {
    const node = state.data.nodes.find(n => n.id === state.selectedNodeId);
    if (!node) {
        return (<Card style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
        <Info size={40} color="var(--text-muted)" style={{ marginBottom: '1rem' }}/>
        <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>No Node Selected</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.5rem' }}>
          Click on any node in the graph canvas to view its detailed properties and connection data.
        </p>
      </Card>);
    }
    let typeColor = 'var(--primary-color)';
    if (node.type === 'Warehouse')
        typeColor = '#f97316'; // Orange
    if (node.type === 'Distribution Center')
        typeColor = 'var(--success-color)'; // Green
    if (node.type === 'Retail Hub')
        typeColor = '#a855f7'; // Purple
    return (<Card style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: `${typeColor}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${typeColor}` }}>
          <Database size={24} color={typeColor}/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{node.name}</h2>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: typeColor, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {node.type}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1 }}>
        
        <div>
          <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Node ID</label>
          <div style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'monospace' }}>{node.id}</div>
        </div>

        <div>
          <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Connections (Degree)</label>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>{node.activeConnections}</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
          <Box size={20} color="var(--text-secondary)"/>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total Capacity</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{node.totalCapacity.toLocaleString()} units</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
          <Activity size={20} color={node.performanceScore >= 85 ? 'var(--success-color)' : 'var(--warning-color)'}/>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Performance Score</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{node.performanceScore}/100</div>
          </div>
        </div>

      </div>

      <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        Select this node as the origin and run BFS/DFS above to visualize its downstream supply chain reach.
      </div>
    </Card>);
};
export default NodeDetailsPanel;
