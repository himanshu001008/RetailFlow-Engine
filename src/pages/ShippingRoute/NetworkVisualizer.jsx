import React, { useRef, useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import { Network } from 'lucide-react';
import ForceGraph2D from 'react-force-graph-2d';
const NetworkVisualizer = ({ state, onNodeClick }) => {
    const { nodes, edges, activePathEdgeIds, activePathNodeIds, selectedStartNode, selectedEndNode } = state;
    const fgRef = useRef(null);
    const containerRef = useRef(null);
    const [dimensions, setDimensions] = useState({ width: 800, height: 500 });
    // Handle responsive resizing
    useEffect(() => {
        if (!containerRef.current)
            return;
        const observer = new ResizeObserver(entries => {
            for (let entry of entries) {
                setDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height
                });
            }
        });
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);
    const graphData = {
        nodes: nodes.map(n => ({ ...n })),
        links: edges.map(e => ({ ...e }))
    };
    return (<Card style={{ gridColumn: 'span 2', padding: 0, overflow: 'hidden', backgroundColor: '#0f172a' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'var(--bg-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Network size={22} color="var(--primary-color)"/>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Logistics Graph Network</h2>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
          D3 Force-Directed Physics Engine
        </div>
      </div>

      <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '500px', backgroundColor: '#0f172a' }}>
        <ForceGraph2D ref={fgRef} width={dimensions.width} height={dimensions.height} graphData={graphData} nodeId="id" nodeCanvasObject={(node, ctx, globalScale) => {
            const label = node.label || node.id;
            const fontSize = 12 / globalScale;
            const isActive = activePathNodeIds.includes(node.id);
            const isStart = node.id === selectedStartNode;
            const isEnd = node.id === selectedEndNode;
            let color = '#3b82f6'; // Base color (Blue)
            if (isActive)
                color = '#818cf8'; // Indigo for path
            if (isStart)
                color = '#34d399'; // Green for start
            if (isEnd)
                color = '#f43f5e'; // Red for end
            // Draw Node
            ctx.beginPath();
            ctx.arc(node.x, node.y, 6, 0, 2 * Math.PI, false);
            ctx.fillStyle = color;
            ctx.fill();
            // Draw Halo
            if (isActive || isStart || isEnd) {
                ctx.beginPath();
                ctx.arc(node.x, node.y, 10, 0, 2 * Math.PI, false);
                ctx.strokeStyle = color;
                ctx.lineWidth = 2 / globalScale;
                ctx.stroke();
            }
            // Draw Label
            ctx.font = `${fontSize}px Sans-Serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = (isActive || isStart || isEnd) ? '#fff' : '#cbd5e1';
            ctx.fillText(label, node.x, node.y + 12);
        }} linkColor={(link) => activePathEdgeIds.includes(link.id) ? '#818cf8' : 'rgba(255, 255, 255, 0.1)'} linkWidth={(link) => activePathEdgeIds.includes(link.id) ? 3 : 1} linkDirectionalParticles={(link) => activePathEdgeIds.includes(link.id) ? 4 : 0} linkDirectionalParticleSpeed={0.01} onNodeClick={(node) => {
            if (onNodeClick)
                onNodeClick(node.id);
        }} d3VelocityDecay={0.3} warmupTicks={100} cooldownTicks={0}/>

        {/* Legend */}
        <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '0.5rem', backdropFilter: 'blur(4px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'rgba(52, 211, 153, 0.2)', border: '2px solid #34d399' }}/>
            <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Origin Node</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'rgba(244, 63, 94, 0.2)', border: '2px solid #f43f5e' }}/>
            <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Destination Node</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'rgba(99, 102, 241, 0.2)', border: '2px solid #818cf8' }}/>
            <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Dijkstra Path</span>
          </div>
        </div>
        
        {/* Interaction Hint */}
        <div style={{ position: 'absolute', top: '1rem', left: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.6)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', fontSize: '0.7rem', color: '#94a3b8', backdropFilter: 'blur(4px)' }}>
          Scroll to Zoom • Click & Drag Canvas • Click Node to set Origin/Dest
        </div>

      </div>
    </Card>);
};
export default NetworkVisualizer;
