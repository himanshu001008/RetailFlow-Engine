import React from 'react';
import { Cpu, ArrowRightToLine, ArrowRightFromLine, Activity } from 'lucide-react';
const FIFOProtocolSection = () => {
    return (<div style={{ gridColumn: 'span 2', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-50%', right: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', bottom: '-50%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <Cpu size={20} color="#38bdf8"/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.5px' }}>FIFO Engine Protocol</h2>
          <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>System Architecture Diagnostics</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', position: 'relative', zIndex: 1 }}>
        
        {/* Protocol Definitions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <ArrowRightToLine size={18} color="#fbbf24"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.1rem', fontFamily: 'monospace' }}>ACTION: ENQUEUE</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Append Request to REAR of Queue</div>
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(14, 165, 233, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <ArrowRightFromLine size={18} color="#38bdf8"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.1rem', fontFamily: 'monospace' }}>ACTION: DEQUEUE</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Process & Remove from FRONT of Queue</div>
            </div>
          </div>
        </div>

        {/* Premium Visualization */}
        <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '8px', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={12}/> Live Sequence Memory
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', justifyContent: 'center' }}>
            {/* Front Label */}
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#38bdf8', transform: 'rotate(-90deg)', letterSpacing: '2px' }}>FRONT</div>
            
            {/* Front Node (First In) */}
            <div style={{ padding: '0.75rem', background: 'linear-gradient(180deg, rgba(56, 189, 248, 0.2) 0%, rgba(56, 189, 248, 0.4) 100%)', border: '1px solid #38bdf8', borderRadius: '4px', textAlign: 'center', boxShadow: '0 0 15px rgba(56,189,248,0.3)', width: '60px' }}>
              <div style={{ fontSize: '0.6rem', fontFamily: 'monospace', color: '#bae6fd', marginBottom: '0.25rem' }}>0xA1</div>
              <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#fff' }}>1st IN</div>
              <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#38bdf8' }}>1st OUT</div>
            </div>
            
            {/* Mid Node */}
            <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', textAlign: 'center', width: '60px' }}>
              <div style={{ fontSize: '0.6rem', fontFamily: 'monospace', color: '#94a3b8', marginBottom: '0.25rem' }}>0xA2</div>
              <div style={{ fontSize: '0.6rem', fontWeight: 600, color: '#cbd5e1' }}>NODE</div>
            </div>

            {/* Rear Node (Last In) */}
            <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px', textAlign: 'center', width: '60px' }}>
              <div style={{ fontSize: '0.6rem', fontFamily: 'monospace', color: '#64748b', marginBottom: '0.25rem' }}>0xA3</div>
              <div style={{ fontSize: '0.6rem', fontWeight: 600, color: '#94a3b8' }}>LAST IN</div>
            </div>

            {/* Rear Label */}
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#fbbf24', transform: 'rotate(-90deg)', letterSpacing: '2px' }}>REAR</div>
          </div>
          <div style={{ width: '80%', height: '8px', borderBottom: '2px solid #475569', borderLeft: '2px solid #475569', borderRight: '2px solid #475569', borderBottomLeftRadius: '4px', borderBottomRightRadius: '4px', marginTop: '10px' }}/>
        </div>

      </div>
    </div>);
};
export default FIFOProtocolSection;
