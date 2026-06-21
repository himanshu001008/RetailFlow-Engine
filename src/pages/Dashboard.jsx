import React from 'react';
import Card from '../components/ui/Card';
import StatBadge from '../components/ui/StatBadge';
import { mockKPIs, mockRecentActivity, mockSystemStatus } from '../data/mockData';
import { CheckCircle2, AlertCircle, Info, FileText, Settings, Users, Plus } from 'lucide-react';
const Dashboard = () => {
    return (<div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Welcome Section */}
      <div>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
        <p className="text-muted">Welcome back to RetailFlow. Here's what's happening with your operations today.</p>
      </div>

      {/* KPI Grid */}
      <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem'
        }}>
        {mockKPIs.map(kpi => (<Card key={kpi.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{kpi.title}</h3>
              <StatBadge trend={kpi.trend} value={kpi.change}/>
            </div>
            <p style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>{kpi.value}</p>
          </Card>))}
      </div>

      {/* Main Content Grid */}
      <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '1.5rem'
        }}>
        
        {/* Recent Activity */}
        <Card style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem' }}>Recent Activity</h2>
            <button style={{ color: 'var(--primary-color)', fontSize: '0.9rem', fontWeight: 500 }}>View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mockRecentActivity.map(activity => (<div key={activity.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{
                width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: activity.status === 'success' ? 'rgba(16, 185, 129, 0.1)' :
                    activity.status === 'error' ? 'rgba(239, 68, 68, 0.1)' :
                        activity.status === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                color: activity.status === 'success' ? 'var(--success-color)' :
                    activity.status === 'error' ? 'var(--danger-color)' :
                        activity.status === 'warning' ? 'var(--warning-color)' : 'var(--primary-color)'
            }}>
                  {activity.status === 'success' ? <CheckCircle2 size={18}/> :
                activity.status === 'error' ? <AlertCircle size={18}/> : <Info size={18}/>}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 500, fontSize: '0.95rem' }}>{activity.action}</p>
                  <p className="text-muted" style={{ fontSize: '0.8rem' }}>{activity.time}</p>
                </div>
              </div>))}
          </div>
        </Card>

        {/* Right Sidebar Panels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Quick Actions */}
          <Card>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Quick Actions</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <button className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', boxShadow: 'none' }}>
                <Plus size={20} style={{ color: 'var(--primary-color)' }}/>
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>New Order</span>
              </button>
              <button className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', boxShadow: 'none' }}>
                <Users size={20} style={{ color: 'var(--success-color)' }}/>
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Add Supplier</span>
              </button>
              <button className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', boxShadow: 'none' }}>
                <FileText size={20} style={{ color: 'var(--warning-color)' }}/>
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Generate Report</span>
              </button>
              <button className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', boxShadow: 'none' }}>
                <Settings size={20} style={{ color: 'var(--text-muted)' }}/>
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Settings</span>
              </button>
            </div>
          </Card>

          {/* System Status */}
          <Card>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>System Status</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {mockSystemStatus.map((sys, idx) => (<div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{sys.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                width: '8px', height: '8px', borderRadius: '50%',
                backgroundColor: sys.status === 'operational' ? 'var(--success-color)' : 'var(--warning-color)'
            }}/>
                    <span style={{ fontSize: '0.8rem', fontWeight: 500, color: sys.status === 'operational' ? 'var(--success-color)' : 'var(--warning-color)' }}>
                      {sys.status === 'operational' ? 'Operational' : 'Degraded'}
                    </span>
                  </div>
                </div>))}
            </div>
          </Card>
        </div>
      </div>
    </div>);
};
export default Dashboard;
