import React from 'react';
import { Database, SearchCode, Bolt, Hash } from 'lucide-react';
const HashMapProtocolSection = () => {
    return (<div style={{ gridColumn: 'span 2', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #111827 0%, #1f2937 100%)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', bottom: '-50%', right: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <Database size={20} color="#818cf8"/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.5px' }}>HashMap O(1) Engine Protocol</h2>
          <p style={{ fontSize: '0.75rem', color: '#9ca3af', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>System Architecture Diagnostics</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', position: 'relative', zIndex: 1 }}>
        
        {/* Protocol Definitions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <Hash size={18} color="#34d399"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.1rem', fontFamily: 'monospace' }}>ACTION: INSERT</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Hash AuthCode → Assign to Bucket</div>
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <SearchCode size={18} color="#818cf8"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.1rem', fontFamily: 'monospace' }}>ACTION: SEARCH</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Hash Query → Direct Bucket Access</div>
            </div>
          </div>
        </div>

        {/* Premium Visualization */}
        <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '8px', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#818cf8', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bolt size={12}/> O(1) Time Complexity Guarantee
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', justifyContent: 'center' }}>
            
            {/* Input Node */}
            <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.65rem', color: '#9ca3af', marginBottom: '0.25rem' }}>QUERY</div>
              <div style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#fff' }}>"AUTH-123"</div>
            </div>

            {/* Hashing Function */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#818cf8' }}>
              <div style={{ width: '20px', height: '2px', backgroundColor: '#818cf8' }}/>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px' }}>HASH()</div>
              <div style={{ width: '20px', height: '2px', backgroundColor: '#818cf8' }}/>
            </div>

            {/* Output Bucket */}
            <div style={{ padding: '0.75rem', background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.2) 0%, rgba(16, 185, 129, 0.4) 100%)', border: '1px solid #34d399', borderRadius: '4px', textAlign: 'center', boxShadow: '0 0 15px rgba(16,185,129,0.3)' }}>
              <div style={{ fontSize: '0.65rem', color: '#a7f3d0', marginBottom: '0.25rem' }}>BUCKET #402</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fff' }}>O(1) ACCESS</div>
            </div>

          </div>
          <div style={{ fontSize: '0.7rem', color: '#6b7280', marginTop: '1rem', textAlign: 'center' }}>
            Direct memory address resolution bypasses sequential searching.
          </div>
        </div>

      </div>
    </div>);
};
export default HashMapProtocolSection;
