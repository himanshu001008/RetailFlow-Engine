import React, { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import { BarChart as BarChartIcon } from 'lucide-react';
const SortingVisualizer = ({ isSorting, algorithm, sampleData }) => {
    // We use the Top 30 items for visualization to prevent UI clutter and ensure performance.
    const [visualData, setVisualData] = useState([]);
    useEffect(() => {
        // Take a small sample of the data's total values for the visualization
        const maxVals = Math.min(30, sampleData.length);
        if (sampleData.length > 0 && !isSorting) {
            setVisualData(sampleData.slice(0, maxVals).map(d => d.totalValue));
        }
    }, [sampleData, isSorting]);
    useEffect(() => {
        if (isSorting) {
            // Simulate sorting animation purely visually
            // In a real DSA visualizer, we would yield arrays step-by-step from the generator.
            // For this high-level module, we create an artificial rapid swapping effect to indicate "processing".
            let swaps = 0;
            const interval = setInterval(() => {
                setVisualData(prev => {
                    const arr = [...prev];
                    const i = Math.floor(Math.random() * arr.length);
                    const j = Math.floor(Math.random() * arr.length);
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    return arr;
                });
                swaps++;
                if (swaps > 20)
                    clearInterval(interval); // Stops after short period
            }, 50);
            return () => clearInterval(interval);
        }
    }, [isSorting]);
    if (!visualData.length)
        return null;
    const maxVal = Math.max(...visualData);
    return (<Card style={{ marginBottom: '1.5rem', backgroundColor: 'var(--bg-secondary)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <BarChartIcon size={20} color="var(--primary-color)"/>
          <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Active Sorting Visualization Engine</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {isSorting && (<span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--warning-color)', backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '12px', animation: 'pulse 1s infinite' }}>
              EXECUTING {algorithm.toUpperCase()}...
            </span>)}
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Dataset View: Top 30 Samples
          </span>
        </div>
      </div>

      <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', gap: '4px', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
        {visualData.map((val, idx) => {
            const heightPercent = Math.max(5, (val / maxVal) * 100);
            return (<div key={idx} style={{
                    flex: 1,
                    height: `${heightPercent}%`,
                    backgroundColor: isSorting ? 'var(--warning-color)' : 'var(--primary-color)',
                    opacity: isSorting ? 0.7 + (Math.random() * 0.3) : 1, // Flicker effect during sort
                    borderRadius: '2px 2px 0 0',
                    transition: isSorting ? 'none' : 'height 0.3s ease-in-out, background-color 0.3s',
                }}/>);
        })}
      </div>
    </Card>);
};
export default SortingVisualizer;
