import React from 'react';
import Card from '../../components/ui/Card';
import { PackagePlus, Play, RotateCcw, Cpu } from 'lucide-react';
const ControlPanel = ({ selectedAlgorithm, isAllocated, onAlgorithmSelect, onGenerateRandom, onOptimize, onReset }) => {
    return (<Card style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Actions */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PackagePlus size={18}/> Cargo Actions
          </h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={onGenerateRandom} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-color)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flex: 1, justifyContent: 'center' }}>
              <PackagePlus size={18}/> Generate 20 Random Boxes
            </button>
            <button onClick={onReset} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', border: '1px solid transparent' }}>
              <RotateCcw size={18}/> Reset
            </button>
          </div>
        </div>

        {/* Algorithm Controls */}
        <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '2rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={18}/> Optimization Engine
          </h3>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Greedy Algorithm</label>
              <select value={selectedAlgorithm} onChange={(e) => onAlgorithmSelect(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
                <option value="First Fit">First Fit</option>
                <option value="Best Fit">Best Fit</option>
                <option value="First Fit Decreasing">First Fit Decreasing</option>
              </select>
            </div>

            <button onClick={onOptimize} disabled={isAllocated} // Disable if already optimized, requires generating new boxes or resetting to re-optimize. Or we could allow re-optimizing with a different algo by dropping them all back? 
     
    // Actually, changing the algo dropdown doesn't reset the state. Let's make the "Optimize" button always available, and if they click it, we dump all boxes back to the dock and re-allocate them using the new algo instantly.
    style={{
            padding: '0.75rem 2rem',
            backgroundColor: 'var(--primary-color)',
            color: '#fff',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            height: '46px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
        }}>
              <Play size={18}/> Execute Allocation
            </button>

          </div>
        </div>

      </div>
    </Card>);
};
export default ControlPanel;
