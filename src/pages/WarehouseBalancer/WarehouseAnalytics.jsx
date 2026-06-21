import React from 'react';
import Card from '../../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Clock, Warehouse as WarehouseIcon, Percent } from 'lucide-react';
const WarehouseAnalytics = ({ warehouses, isAllocated, comparisons }) => {
    if (!isAllocated || warehouses.length === 0)
        return null;
    const occupancyData = warehouses.map(wh => ({
        name: wh.label,
        utilization: (wh.usedCapacity / wh.maxCapacity) * 100,
        wasted: wh.maxCapacity - wh.usedCapacity
    }));
    const averageUtilization = occupancyData.reduce((sum, d) => sum + d.utilization, 0) / occupancyData.length;
    return (<div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Algorithm Comparison Panel */}
      {comparisons && comparisons.length > 0 && (<Card style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            Algorithm Performance Comparison
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
            {comparisons.map((comp, idx) => (<div key={idx} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--primary-color)', marginBottom: '1rem' }}>{comp.algorithm}</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={14}/> Execution Time</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, fontFamily: 'monospace' }}>{comp.executionTimeMs.toFixed(3)} ms</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Percent size={14}/> Space Utilization</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: comp.utilizationPercentage > 85 ? 'var(--success-color)' : 'var(--text-primary)' }}>{comp.utilizationPercentage.toFixed(1)}%</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><WarehouseIcon size={14}/> Warehouses Used</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp.warehousesUsed}</span>
                  </div>
                </div>
              </div>))}
          </div>
        </Card>)}

      <Card style={{ gridColumn: 'span 2' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Space Utilization Analytics</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          
          <div>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Container Utilization Percentage</h3>
            <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={occupancyData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false}/>
                  <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false}/>
                  <RechartsTooltip formatter={(val) => [`${Number(val).toFixed(1)}%`, 'Utilization']} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                  <ReferenceLine y={averageUtilization} stroke="var(--warning-color)" strokeDasharray="3 3"/>
                  <Bar dataKey="utilization" fill="var(--primary-color)" radius={[4, 4, 0, 0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Dotted line indicates Average Utilization ({averageUtilization.toFixed(1)}%)
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Wasted Volume (Empty Space)</h3>
            <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={occupancyData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false}/>
                  <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false}/>
                  <RechartsTooltip formatter={(val) => [`${val}v`, 'Wasted Volume']} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                  <Bar dataKey="wasted" fill="var(--danger-color)" radius={[4, 4, 0, 0]} opacity={0.8}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Lower is better. High wasted space in final bins is common in Greedy allocation.
            </div>
          </div>

        </div>
      </Card>
    </div>);
};
export default WarehouseAnalytics;
