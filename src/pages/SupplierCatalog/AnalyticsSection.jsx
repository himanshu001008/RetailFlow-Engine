import React from 'react';
import Card from '../../components/ui/Card';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const AnalyticsSection = ({ suppliers, products }) => {
    // 1. Reliability Distribution
    const dist = { excellent: 0, good: 0, average: 0, risky: 0 };
    suppliers.forEach(s => {
        if (s.reliabilityScore >= 90)
            dist.excellent++;
        else if (s.reliabilityScore >= 75)
            dist.good++;
        else if (s.reliabilityScore >= 60)
            dist.average++;
        else
            dist.risky++;
    });
    const relData = [
        { name: 'Excellent', value: dist.excellent, color: '#10b981' },
        { name: 'Good', value: dist.good, color: '#6366f1' },
        { name: 'Average', value: dist.average, color: '#f59e0b' },
        { name: 'Risky', value: dist.risky, color: '#ef4444' }
    ];
    // 2. Products by Category
    const catMap = {};
    products.forEach(p => { catMap[p.category] = (catMap[p.category] || 0) + 1; });
    const catData = Object.entries(catMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
    // 3. Top 10 Suppliers
    const top10 = [...suppliers].sort((a, b) => b.reliabilityScore - a.reliabilityScore).slice(0, 10);
    return (<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
      <Card style={{ gridColumn: 'span 1' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Reliability Distribution</h3>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={relData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {relData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color}/>)}
              </Pie>
              <Tooltip formatter={(val) => [`${val} Suppliers`, 'Count']}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', fontSize: '0.8rem' }}>
          {relData.map(d => (<div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: d.color }}/>
              {d.name}
            </div>))}
        </div>
      </Card>

      <Card style={{ gridColumn: 'span 1' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Products by Category</h3>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={catData} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" hide/>
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} width={80}/>
              <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }}/>
              <Bar dataKey="value" fill="var(--primary-color)" radius={[0, 4, 4, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card style={{ gridColumn: 'span 1' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Top 10 Reliable Suppliers</h3>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={top10}>
              <XAxis dataKey="name" hide/>
              <YAxis domain={[80, 100]} hide/>
              <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }}/>
              <Bar dataKey="reliabilityScore" fill="var(--success-color)" radius={[4, 4, 0, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-muted" style={{ fontSize: '0.8rem', textAlign: 'center' }}>Hover over bars to see supplier details</p>
      </Card>
    </div>);
};
export default AnalyticsSection;
