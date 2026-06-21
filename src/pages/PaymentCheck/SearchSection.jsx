import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import { Search, Eraser, Lightbulb } from 'lucide-react';
const SearchSection = ({ onSearch, onClear, sampleCodes }) => {
    const [authCode, setAuthCode] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!authCode.trim())
            return;
        onSearch(authCode.trim().toUpperCase());
    };
    const handleClear = () => {
        setAuthCode('');
        onClear();
    };
    const loadSample = () => {
        const randomCode = sampleCodes[Math.floor(Math.random() * sampleCodes.length)];
        setAuthCode(randomCode);
    };
    return (<Card style={{ marginBottom: '1.5rem' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        <div>
          <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Authorization Code
          </label>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem', color: 'var(--text-muted)' }}>
              <Search size={20}/>
            </div>
            <input type="text" value={authCode} onChange={(e) => setAuthCode(e.target.value)} placeholder="Enter Authorization Code... (e.g. AUTH-XYZ-123)" style={{
            width: '100%',
            padding: '1.25rem 1.25rem 1.25rem 3rem',
            fontSize: '1.1rem',
            borderRadius: 'var(--radius-md)',
            border: '2px solid var(--border-color)',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            outline: 'none',
            transition: 'border-color 0.2s',
            fontFamily: 'monospace'
        }} onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'} onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}/>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button type="button" onClick={loadSample} style={{ padding: '0.75rem 1rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
            <Lightbulb size={16}/> Load Sample Code
          </button>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="button" onClick={handleClear} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <Eraser size={18}/> Clear
            </button>
            <button type="submit" style={{ padding: '0.75rem 2rem', backgroundColor: 'var(--primary-color)', color: '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              Verify Payment
            </button>
          </div>
        </div>

      </form>
    </Card>);
};
export default SearchSection;
