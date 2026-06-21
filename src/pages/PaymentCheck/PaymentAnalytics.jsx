import React from 'react';
import Card from '../../components/ui/Card';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
const PaymentAnalytics = ({ metrics }) => {
    const pieData = [
        { name: 'Verified', value: metrics.verifiedPayments, color: 'var(--success-color)' },
        { name: 'Pending/Invalid', value: metrics.failedVerifications, color: 'var(--danger-color)' },
        { name: 'Unknown/Other', value: metrics.totalTransactions - metrics.verifiedPayments - metrics.failedVerifications, color: 'var(--warning-color)' }
    ];
    // Mock daily activity data
    const barData = [
        { name: 'Mon', Lookups: 1200 },
        { name: 'Tue', Lookups: 1900 },
        { name: 'Wed', Lookups: 1500 },
        { name: 'Thu', Lookups: 2100 },
        { name: 'Fri', Lookups: 2400 },
        { name: 'Sat', Lookups: 3100 },
        { name: 'Sun', Lookups: metrics.totalLookups } // Tie Sunday to current interactive lookups
    ];
    return (<Card style={{ gridColumn: 'span 2' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Transaction Database Analytics</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        <div>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Global Status Distribution</h3>
          <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color}/>))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Daily Verification Activity</h3>
          <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }}/>
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                <RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                <Bar dataKey="Lookups" fill="var(--primary-color)" radius={[4, 4, 0, 0]} barSize={30}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </Card>);
};
export default PaymentAnalytics;
