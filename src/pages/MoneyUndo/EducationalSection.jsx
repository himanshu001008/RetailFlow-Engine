import React from 'react';
import { Cpu, ArrowDownToLine, ArrowUpFromLine, Activity } from 'lucide-react';
const EducationalSection = () => {
    return (<div style={{ gridColumn: 'span 2', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #1e1e2f 0%, #2a2a40 100%)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', bottom: '-50%', right: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <Cpu size={20} color="#818cf8"/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.5px' }}>LIFO Engine Protocol</h2>
          <p style={{ fontSize: '0.75rem', color: '#9ca3af', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>System Architecture Diagnostics</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', position: 'relative', zIndex: 1 }}>
        
        {/* Protocol Definitions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <ArrowDownToLine size={18} color="#34d399"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.1rem', fontFamily: 'monospace' }}>ACTION: PUSH</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Commit Adjustment to Stack</div>
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <ArrowUpFromLine size={18} color="#f87171"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.1rem', fontFamily: 'monospace' }}>ACTION: POP</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Revert Latest Operation (Undo)</div>
            </div>
          </div>
        </div>

        {/* Premium Visualization */}
        <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '8px', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#818cf8', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={12}/> Live Stack Memory
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', width: '100%', maxWidth: '240px' }}>
            {/* Top Node */}
            <div style={{ width: '100%', padding: '0.75rem', background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.2) 0%, rgba(99, 102, 241, 0.4) 100%)', border: '1px solid #818cf8', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 0 15px rgba(99,102,241,0.3)' }}>
              <span style={{ fontSize: '0.7rem', fontFamily: 'monospace', color: '#c7d2fe' }}>0x00A3</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fff' }}>LATEST (LIFO)</span>
            </div>
            {/* Mid Node */}
            <div style={{ width: '90%', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.65rem', fontFamily: 'monospace', color: '#6b7280' }}>0x00A2</span>
              <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>STATE NODE</span>
            </div>
            {/* Base Node */}
            <div style={{ width: '80%', padding: '0.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.65rem', fontFamily: 'monospace', color: '#4b5563' }}>0x00A1</span>
              <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>BASE NODE</span>
            </div>
            {/* Container Base */}
            <div style={{ width: '100%', height: '8px', borderBottom: '2px solid #4b5563', borderLeft: '2px solid #4b5563', borderRight: '2px solid #4b5563', borderBottomLeftRadius: '4px', borderBottomRightRadius: '4px', marginTop: '2px' }}/>
          </div>
        </div>

      </div>
    </div>);
};
export default EducationalSection;
