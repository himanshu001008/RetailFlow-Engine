import React from 'react';
import { Package, Combine, ArrowDownUp, Minimize2 } from 'lucide-react';
const BinPackingProtocolSection = () => {
    return (<div style={{ gridColumn: 'span 2', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(248, 113, 113, 0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', bottom: '-50%', right: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(239, 68, 68, 0.1) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <Combine size={20} color="#fca5a5"/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.5px' }}>Bin Packing Optimization Engine</h2>
          <p style={{ fontSize: '0.75rem', color: '#fecaca', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>Greedy Algorithm Protocols</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
        
        {/* First Fit */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(248, 113, 113, 0.2)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Package size={20} color="#fca5a5"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>First Fit</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#fecaca', lineHeight: 1.5 }}>Places each box into the very first warehouse that has enough remaining capacity to hold it.</p>
          </div>
        </div>

        {/* Best Fit */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Minimize2 size={20} color="#ef4444"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>Best Fit</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#fecaca', lineHeight: 1.5 }}>Places the box into the warehouse that will leave the absolute minimum wasted space afterwards.</p>
          </div>
        </div>

        {/* FFD */}
        <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(252, 165, 165, 0.4)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', boxShadow: 'inset 0 0 15px rgba(239, 68, 68, 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <ArrowDownUp size={20} color="#f87171"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0, color: '#fca5a5' }}>First Fit Decreasing</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#fecaca', lineHeight: 1.5 }}>Sorts all boxes by Volume (largest first), then applies First Fit. <strong style={{ color: '#fff' }}>Recommended strategy</strong> for optimal greedy packing.</p>
          </div>
        </div>

      </div>
    </div>);
};
export default BinPackingProtocolSection;
