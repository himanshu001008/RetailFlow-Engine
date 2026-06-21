import React from 'react';
import { ArrowDownUp, Layers, SplitSquareHorizontal, Network } from 'lucide-react';
const SortingProtocolSection = () => {
    return (<div style={{ gridColumn: 'span 2', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-50%', right: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', bottom: '-50%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <ArrowDownUp size={20} color="#a78bfa"/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.5px' }}>Sorting Engine Architecture Protocol</h2>
          <p style={{ fontSize: '0.75rem', color: '#c7d2fe', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>Algorithm Diagnostics</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
        
        {/* Quick Sort */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(167, 139, 250, 0.2)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <SplitSquareHorizontal size={20} color="#a78bfa"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>Quick Sort</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#c7d2fe', lineHeight: 1.5 }}>Divides data using a pivot element, partitioning smaller items to one side and larger to the other recursively.</p>
          </div>
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.75rem', color: '#a78bfa', fontFamily: 'monospace' }}>AVG COMPLEXITY</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>O(n log n)</span>
          </div>
        </div>

        {/* Merge Sort */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(99, 102, 241, 0.2)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Layers size={20} color="#818cf8"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>Merge Sort</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#c7d2fe', lineHeight: 1.5 }}>A stable, divide-and-conquer algorithm that recursively halves the list before merging sorted sublists together.</p>
          </div>
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.75rem', color: '#818cf8', fontFamily: 'monospace' }}>COMPLEXITY</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>O(n log n)</span>
          </div>
        </div>

        {/* Heap Sort */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(244, 114, 182, 0.2)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Network size={20} color="#f472b6"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>Heap Sort</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#c7d2fe', lineHeight: 1.5 }}>Organizes data into a binary heap structure, repeatedly extracting the maximum/minimum element to build the sorted array.</p>
          </div>
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.75rem', color: '#f472b6', fontFamily: 'monospace' }}>COMPLEXITY</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>O(n log n)</span>
          </div>
        </div>

      </div>
    </div>);
};
export default SortingProtocolSection;
