import React from 'react';
import Drawer from '../../components/ui/Drawer';
import ProgressBar from '../../components/ui/ProgressBar';
import { Mail, Phone, Clock, Package, Globe, Hash, CheckSquare } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
const SupplierDrawer = ({ supplier, isOpen, onClose }) => {
    if (!supplier)
        return <Drawer isOpen={isOpen} onClose={onClose} title="Supplier Details">Loading...</Drawer>;
    return (<Drawer isOpen={isOpen} onClose={onClose} title={supplier.name}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Contact Info */}
        <section>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Contact Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Hash size={16} color="var(--text-muted)"/>
              <span style={{ fontSize: '0.9rem' }}>{supplier.id}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Globe size={16} color="var(--text-muted)"/>
              <span style={{ fontSize: '0.9rem' }}>{supplier.region}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Mail size={16} color="var(--text-muted)"/>
              <span style={{ fontSize: '0.9rem' }}>{supplier.contactEmail}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Phone size={16} color="var(--text-muted)"/>
              <span style={{ fontSize: '0.9rem' }}>{supplier.contactPhone}</span>
            </div>
          </div>
        </section>

        {/* Performance Metrics */}
        <section>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Performance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <ProgressBar value={supplier.reliabilityScore} label="Overall Reliability Score"/>
            <ProgressBar value={supplier.deliveryPerformance} label="On-Time Delivery Rate"/>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Package size={16} color="var(--primary-color)"/>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Products</span>
                </div>
                <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{supplier.totalProducts}</p>
              </div>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Clock size={16} color="var(--warning-color)"/>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Avg Lead Time</span>
                </div>
                <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{supplier.avgLeadTime} Days</p>
              </div>
              <div style={{ gridColumn: 'span 2', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <CheckSquare size={16} color="var(--success-color)"/>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Orders Fulfilled</span>
                </div>
                <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{supplier.totalOrdersFulfilled.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Historical Trends Charts */}
        <section>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Historical Trends</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Reliability Trend</p>
              <div style={{ height: '180px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={supplier.reliabilityHistory} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                    <Line type="monotone" dataKey="score" name="Reliability" stroke="var(--primary-color)" strokeWidth={2} dot={{ r: 3, fill: 'var(--primary-color)' }}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Delivery Performance Trend</p>
              <div style={{ height: '180px', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={supplier.deliveryHistory} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)"/>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}/>
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}/>
                    <Line type="monotone" dataKey="rate" name="Delivery %" stroke="var(--success-color)" strokeWidth={2} dot={{ r: 3, fill: 'var(--success-color)' }}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

      </div>
    </Drawer>);
};
export default SupplierDrawer;
