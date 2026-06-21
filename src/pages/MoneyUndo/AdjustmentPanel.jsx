import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import { Undo2, Check } from 'lucide-react';
const AdjustmentPanel = ({ onApply, onUndo, isStackEmpty }) => {
    const [action, setAction] = useState('Increase Balance');
    const [amount, setAmount] = useState('');
    const [reason, setReason] = useState('');
    const [notes, setNotes] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0)
            return;
        onApply(action, Number(amount), reason, notes);
        setAmount('');
        setReason('');
        setNotes('');
    };
    return (<Card style={{ gridColumn: 'span 1' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Adjustment Panel</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Action</label>
          <select value={action} onChange={(e) => setAction(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
            <option value="Increase Balance">Increase Balance</option>
            <option value="Decrease Balance">Decrease Balance</option>
            <option value="Increase Credit Limit">Increase Credit Limit</option>
            <option value="Decrease Credit Limit">Decrease Credit Limit</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Amount ($)</label>
          <input type="number" required min="1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 5000" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}/>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Reason Code</label>
          <select value={reason} required onChange={(e) => setReason(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
            <option value="" disabled>Select a reason...</option>
            <option value="Invoice Payment">Invoice Payment</option>
            <option value="Credit Extension">Credit Extension</option>
            <option value="Refund">Refund / Reversal</option>
            <option value="Manual Adjustment">Manual Adjustment</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Notes</label>
          <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional internal notes..." style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}/>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" style={{ flex: 1, padding: '0.75rem', backgroundColor: 'var(--primary-color)', color: '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Check size={18}/> Apply Change
          </button>
          <button type="button" onClick={onUndo} disabled={isStackEmpty} style={{ flex: 1, padding: '0.75rem', backgroundColor: isStackEmpty ? 'var(--bg-tertiary)' : 'var(--danger-color)', color: isStackEmpty ? 'var(--text-muted)' : '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: isStackEmpty ? 'not-allowed' : 'pointer' }}>
            <Undo2 size={18}/> Undo Last
          </button>
        </div>

      </form>
    </Card>);
};
export default AdjustmentPanel;
