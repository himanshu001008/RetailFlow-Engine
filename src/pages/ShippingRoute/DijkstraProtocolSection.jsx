import React from 'react';
import { Route, MapPin, SearchCode, Braces } from 'lucide-react';
const DijkstraProtocolSection = () => {
    return (<div style={{ gridColumn: 'span 2', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #022c22 0%, #064e3b 100%)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(52, 211, 153, 0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', bottom: '-50%', right: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <Route size={20} color="#34d399"/>
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.5px' }}>Dijkstra's Shortest Path Protocol</h2>
          <p style={{ fontSize: '0.75rem', color: '#a7f3d0', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>Graph Network Architecture</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', position: 'relative', zIndex: 1 }}>
        
        {/* Protocol Definitions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(52, 211, 153, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <Braces size={18} color="#34d399"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#a7f3d0', marginBottom: '0.1rem', fontFamily: 'monospace' }}>DATA STRUCTURE</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Adjacency List Mapping Nodes to Weighted Edges</div>
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.5rem', borderRadius: '6px' }}>
              <SearchCode size={18} color="#10b981"/>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#a7f3d0', marginBottom: '0.1rem', fontFamily: 'monospace' }}>ALGORITHM LOGIC</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>Iteratively relax edge weights to find minimum cost</div>
            </div>
          </div>
        </div>

        {/* Premium Visualization */}
        <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(52, 211, 153, 0.2)', borderRadius: '8px', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#34d399', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={12}/> Traversal Logic
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', justifyContent: 'center' }}>
            
            <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.65rem', color: '#a7f3d0', marginBottom: '0.25rem' }}>START</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>Node A</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#34d399' }}>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '4px' }}>Cost: 4</div>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#34d399', position: 'relative' }}>
                <div style={{ position: 'absolute', right: 0, top: '-4px', width: '0', height: '0', borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '5px solid #34d399' }}/>
              </div>
            </div>

            <div style={{ padding: '0.75rem', background: 'linear-gradient(180deg, rgba(52, 211, 153, 0.2) 0%, rgba(52, 211, 153, 0.4) 100%)', border: '1px solid #34d399', borderRadius: '4px', textAlign: 'center', boxShadow: '0 0 15px rgba(52,211,153,0.3)' }}>
              <div style={{ fontSize: '0.65rem', color: '#d1fae5', marginBottom: '0.25rem' }}>END</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>Node B</div>
            </div>

          </div>
          <div style={{ fontSize: '0.7rem', color: '#6ee7b7', marginTop: '1rem', textAlign: 'center' }}>
            Time Complexity: O(V²) unoptimized, or O(V + E log V) with Priority Queue.
          </div>
        </div>

      </div>
    </div>);
};
export default DijkstraProtocolSection;
