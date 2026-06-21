import React from 'react';
import Card from '../../components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';
const QueueAnalytics = ({ state }) => {
    const averageProcessingTime = state.requestsProcessedToday > 0
        ? (state.totalProcessingTime / state.requestsProcessedToday).toFixed(1)
        : '0';
    return (<Card style={{ gridColumn: 'span 2' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Queue Analytics</h2>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Avg Processing Time: <strong style={{ color: 'var(--primary-color)' }}>{averageProcessingTime}s</strong>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        <div>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Queue Length Over Time</h3>
          <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={state.analyticsData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLength" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                <XAxis dataKey="timestamp" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                <Tooltip formatter={(val) => [val, 'Length']} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                <Area type="stepAfter" dataKey="queueLength" stroke="var(--primary-color)" fillOpacity={1} fill="url(#colorLength)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Processing Velocity (Current State)</h3>
          <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
            { name: 'Pending', count: state.queue.length, fill: 'var(--primary-color)' },
            { name: 'Processing', count: state.processingItem ? 1 : 0, fill: 'var(--warning-color)' },
            { name: 'Completed', count: state.requestsProcessedToday, fill: 'var(--success-color)' }
        ]} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }}/>
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </Card>);
};
export default QueueAnalytics;
