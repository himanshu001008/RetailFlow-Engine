import React from 'react';
import Card from '../../components/ui/Card';
import { Warehouse as WarehouseIcon, AlertCircle } from 'lucide-react';
import { WAREHOUSE_CAPACITY } from './binPackingAlgorithms';
const WarehouseVisualizer = ({ warehouses, isAllocated }) => {
    if (!isAllocated || warehouses.length === 0) {
        return (<Card style={{ gridColumn: 'span 2', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
        <AlertCircle size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }}/>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Awaiting Allocation</h3>
        <p style={{ color: 'var(--text-muted)' }}>Generate boxes and execute allocation to visualize warehouse packing.</p>
      </Card>);
    }
    return (<Card style={{ gridColumn: 'span 2', padding: 0, overflow: 'hidden', backgroundColor: 'var(--bg-primary)' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <WarehouseIcon size={22} color="var(--primary-color)"/>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Storage Bin Visualization</h2>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
          1D Volumetric Stacking (Max Cap: {WAREHOUSE_CAPACITY}v)
        </div>
      </div>

      <div style={{
            display: 'flex',
            gap: '2rem',
            padding: '2rem',
            overflowX: 'auto',
            minHeight: '400px',
            alignItems: 'flex-end',
            backgroundColor: '#0f172a' // Dark premium background for visualization
        }}>
        {warehouses.map(wh => {
            const utilizationPercentage = (wh.usedCapacity / wh.maxCapacity) * 100;
            let barColor = 'var(--success-color)';
            if (utilizationPercentage < 50)
                barColor = 'var(--danger-color)';
            else if (utilizationPercentage < 80)
                barColor = 'var(--warning-color)';
            return (<div key={wh.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', minWidth: '140px' }}>
              
              {/* The physical Warehouse Container */}
              <div style={{
                    width: '120px',
                    height: '300px',
                    border: '4px solid #334155',
                    borderTop: 'none',
                    borderRadius: '0 0 8px 8px',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end', // Boxes stack from the bottom
                    backgroundColor: 'rgba(30, 41, 59, 0.5)',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                }}>
                {/* Background grid lines for scale */}
                <div style={{ position: 'absolute', top: '25%', left: 0, right: 0, borderTop: '1px dashed rgba(255,255,255,0.1)' }}/>
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, borderTop: '1px dashed rgba(255,255,255,0.1)' }}/>
                <div style={{ position: 'absolute', top: '75%', left: 0, right: 0, borderTop: '1px dashed rgba(255,255,255,0.1)' }}/>

                {/* The Boxes inside */}
                {wh.boxes.map(box => {
                    const heightPercent = (box.volume / wh.maxCapacity) * 100;
                    return (<div key={box.id} style={{
                            height: `${heightPercent}%`,
                            width: '100%',
                            backgroundColor: box.color,
                            borderTop: '1px solid rgba(255,255,255,0.2)',
                            borderBottom: '1px solid rgba(0,0,0,0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            transition: 'all 0.5s ease',
                            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)'
                        }} title={`Cat: ${box.category} | Vol: ${box.volume}`}>
                      {heightPercent > 8 && (<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.1 }}>
                          <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#fff', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                            {box.volume}v
                          </span>
                          {heightPercent > 12 && (<span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' }}>
                              {box.category}
                            </span>)}
                        </div>)}
                    </div>);
                })}
              </div>

              {/* Warehouse Label and Stats */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc' }}>{wh.label}</div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                  {wh.usedCapacity} / {wh.maxCapacity}v
                </div>
                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '60px', height: '4px', backgroundColor: '#334155', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${utilizationPercentage}%`, backgroundColor: barColor }}/>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: barColor, fontWeight: 700 }}>{utilizationPercentage.toFixed(0)}%</span>
                </div>
              </div>

            </div>);
        })}
      </div>
    </Card>);
};
export default WarehouseVisualizer;
