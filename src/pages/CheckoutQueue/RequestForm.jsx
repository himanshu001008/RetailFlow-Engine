import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import { PlusCircle, Eraser } from 'lucide-react';
const RequestForm = ({ onEnqueue }) => {
    const [vendorName, setVendorName] = useState('');
    const [vendorId, setVendorId] = useState('');
    const [orderValue, setOrderValue] = useState('');
    const [priority, setPriority] = useState('Standard');
    const [productCount, setProductCount] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!vendorName || !vendorId || !orderValue || !productCount)
            return;
        onEnqueue(vendorName, vendorId, Number(orderValue), priority, Number(productCount));
        handleClear();
    };
    const handleClear = () => {
        setVendorName('');
        setVendorId('');
        setOrderValue('');
        setPriority('Standard');
        setProductCount('');
    };
    return (<Card style={{ gridColumn: 'span 1' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>New Purchase Request</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Vendor Name</label>
          <input type="text" required value={vendorName} onChange={(e) => setVendorName(e.target.value)} placeholder="e.g. Acme Corp" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}/>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Vendor ID</label>
            <input type="text" required value={vendorId} onChange={(e) => setVendorId(e.target.value)} placeholder="VND-102" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}/>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Order Value ($)</label>
            <input type="number" required min="1" value={orderValue} onChange={(e) => setOrderValue(e.target.value)} placeholder="5000" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}/>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
              <option value="Standard">Standard</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Product Count</label>
            <input type="number" required min="1" value={productCount} onChange={(e) => setProductCount(e.target.value)} placeholder="12" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}/>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" style={{ flex: 1, padding: '0.75rem', backgroundColor: 'var(--primary-color)', color: '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <PlusCircle size={18}/> Add To Queue (Rear)
          </button>
          <button type="button" onClick={handleClear} style={{ padding: '0.75rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Eraser size={18}/> Clear
          </button>
        </div>

      </form>
    </Card>);
};
export default RequestForm;
