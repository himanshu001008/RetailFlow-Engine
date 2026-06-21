import React, { useRef, useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import ForceGraph2D from 'react-force-graph-2d';
const GraphCanvas = ({ state, onNodeClick }) => {
    const fgRef = useRef(null);
    const containerRef = useRef(null);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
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
    // Format data for react-force-graph
    const graphData = {
        nodes: state.data.nodes.map(n => ({ ...n })),
        links: state.data.links.map(l => ({ ...l }))
    };
    return (<Card style={{ height: '100%', padding: 0, overflow: 'hidden', position: 'relative' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%', backgroundColor: '#0f172a' }} // Very dark blue/slate for premium look
    >
        <ForceGraph2D ref={fgRef} width={dimensions.width} height={dimensions.height} graphData={graphData} nodeId="id" 
    // Custom node rendering
    nodeCanvasObject={(node, ctx, globalScale) => {
            const label = node.name;
            const fontSize = 12 / globalScale;
            // Highlight visited nodes during traversal
            const isVisited = state.visitedNodes.has(node.id);
            const isSelected = state.selectedNodeId === node.id;
            let color = '#3b82f6'; // Blue: Supplier
            if (node.type === 'Warehouse')
                color = '#f97316'; // Orange
            if (node.type === 'Distribution Center')
                color = '#10b981'; // Green
            if (node.type === 'Retail Hub')
                color = '#a855f7'; // Purple
            if (isVisited)
                color = '#ef4444'; // Red highlight during traversal
            // Draw Node
            ctx.beginPath();
            ctx.arc(node.x, node.y, isSelected ? 8 : (isVisited ? 6 : 4), 0, 2 * Math.PI, false);
            ctx.fillStyle = color;
            ctx.fill();
            // Draw Selection/Visited Halo
            if (isSelected || isVisited) {
                ctx.beginPath();
                ctx.arc(node.x, node.y, isSelected ? 12 : 9, 0, 2 * Math.PI, false);
                ctx.strokeStyle = isSelected ? '#fff' : 'rgba(239, 68, 68, 0.5)';
                ctx.lineWidth = 2 / globalScale;
                ctx.stroke();
            }
            // Draw Label on hover (or if zoomed in enough)
            if (globalScale > 2) {
                ctx.font = `${fontSize}px Sans-Serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = isVisited ? '#fca5a5' : '#cbd5e1';
                ctx.fillText(label, node.x, node.y + 8);
            }
        }} 
    // Edge styling
    linkColor={(link) => {
            if (state.visitedLinks.has(link.id))
                return '#ef4444'; // Red highlight
            switch (link.status) {
                case 'Congested': return 'rgba(245, 158, 11, 0.4)';
                case 'Maintenance': return 'rgba(239, 68, 68, 0.2)';
                default: return 'rgba(255, 255, 255, 0.1)';
            }
        }} linkWidth={(link) => state.visitedLinks.has(link.id) ? 2 : 1} linkDirectionalParticles={(link) => state.visitedLinks.has(link.id) ? 4 : 0} linkDirectionalParticleSpeed={0.01} onNodeClick={(node) => onNodeClick(node.id)} 
    // Physics tuning
    d3VelocityDecay={0.3} warmupTicks={100} cooldownTicks={0}/>
      </div>

      {/* Legend Overlay */}
      <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '0.5rem', backdropFilter: 'blur(4px)' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.25rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.25rem' }}>Graph Node Types</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6' }}/>
          <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Supplier</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f97316' }}/>
          <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Warehouse</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }}/>
          <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Distribution Center</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#a855f7' }}/>
          <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Retail Hub</span>
        </div>
      </div>
      
      {/* Interaction Hint */}
      <div style={{ position: 'absolute', top: '1rem', left: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.6)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', fontSize: '0.7rem', color: '#94a3b8', backdropFilter: 'blur(4px)' }}>
        Scroll to Zoom • Click & Drag Canvas • Click Node to View Details
      </div>

    </Card>);
};
export default GraphCanvas;
