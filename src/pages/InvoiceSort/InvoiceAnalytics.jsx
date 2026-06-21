import React from 'react';
import Card from '../../components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
const InvoiceAnalytics = ({ invoices }) => {
    // Aggregate data for Category Breakdown
    const categoryMap = new Map();
    invoices.forEach(inv => {
        const current = categoryMap.get(inv.category) || 0;
        categoryMap.set(inv.category, current + inv.totalValue);
    });
    const pieData = Array.from(categoryMap.entries())
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5); // Top 5 categories
    const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b'];
    // Distribution chart: group invoices into 10 buckets
    const maxVal = Math.max(...invoices.map(i => i.totalValue));
    const bucketSize = maxVal / 10;
    const distribution = Array.from({ length: 10 }, (_, i) => ({
        range: `$${Math.round(i * bucketSize / 1000)}k+`,
        count: 0
    }));
    invoices.forEach(inv => {
        let index = Math.floor(inv.totalValue / bucketSize);
        if (index >= 10)
            index = 9;
        distribution[index].count++;
    });
    return (<Card style={{ gridColumn: 'span 2', marginBottom: '1.5rem' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Value Distribution Analytics</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        <div>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Top 5 Categories by Value</h3>
          <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((_, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>))}
                </Pie>
                <RechartsTooltip formatter={(val) => [`$${val.toLocaleString()}`, 'Value']} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Invoice Value Distribution Curve</h3>
          <div style={{ height: '250px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={distribution} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                <RechartsTooltip formatter={(val) => [val, 'Invoices']} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                <Area type="monotone" dataKey="count" stroke="var(--primary-color)" fillOpacity={1} fill="url(#colorCount)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </Card>);
};
export default InvoiceAnalytics;
