import React from 'react';
import { Share2, Route, Maximize, ArrowDownToDot } from 'lucide-react';
const GraphProtocolSection = () => {
    return (<div style={{ gridColumn: 'span 2', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', bottom: '-50%', right: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <Share2 size={20} color="#60a5fa"/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.5px' }}>Graph Traversal Architecture</h2>
          <p style={{ fontSize: '0.75rem', color: '#93c5fd', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>Network Search Algorithms</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
        
        {/* Core Concept */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Route size={20} color="#94a3b8"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>Graph Data Structure</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5 }}>A mathematical structure consisting of <strong>Nodes</strong> (entities like warehouses) connected by <strong>Edges</strong> (relationships like transport routes).</p>
          </div>
        </div>

        {/* BFS */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', boxShadow: 'inset 0 0 15px rgba(59, 130, 246, 0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Maximize size={20} color="#60a5fa"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0, color: '#93c5fd' }}>Breadth-First Search (BFS)</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5 }}>Explores the network equally in all directions, analyzing all immediate neighbors before moving deeper. <strong style={{ color: '#fff' }}>Uses a Queue.</strong></p>
          </div>
        </div>

        {/* DFS */}
        <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', boxShadow: 'inset 0 0 15px rgba(168, 85, 247, 0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <ArrowDownToDot size={20} color="#c084fc"/>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0, color: '#d8b4fe' }}>Depth-First Search (DFS)</h3>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5 }}>Explores as far as possible along each branch before backtracking. Great for finding isolated end-points. <strong style={{ color: '#fff' }}>Uses a Stack.</strong></p>
          </div>
        </div>

      </div>
    </div>);
};
export default GraphProtocolSection;
