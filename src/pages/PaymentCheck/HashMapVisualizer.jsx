import React, { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import { DatabaseZap } from 'lucide-react';
const HashMapVisualizer = ({ searchResult }) => {
    const [activeBucket, setActiveBucket] = useState(null);
    // We mock a grid of 60 visible buckets to represent a "window" into the 10,000 buckets
    const totalVisibleBuckets = 60;
    useEffect(() => {
        if (searchResult) {
            // Simulate mapping the 0-9999 bucket ID to one of our 60 visible buckets for the animation
            const mappedBucket = searchResult.bucketId % totalVisibleBuckets;
            setActiveBucket(mappedBucket);
            // Auto-clear active flash after animation
            const timer = setTimeout(() => {
                // We keep it highlighted, but maybe remove a super bright flash class
                // For now, just keeping it active is fine
            }, 500);
            return () => clearTimeout(timer);
        }
        else {
            setActiveBucket(null);
        }
    }, [searchResult]);
    return (<Card style={{ gridColumn: 'span 2', overflow: 'hidden', padding: 0 }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <DatabaseZap size={22} color="var(--primary-color)"/>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>HashMap Memory Grid</h2>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
          O(1) Time Complexity Window
        </div>
      </div>

      <div style={{ padding: '2rem', backgroundColor: '#0f172a' }}> {/* Force a dark bg for the memory grid to look premium */}
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(40px, 1fr))',
            gap: '8px',
            justifyContent: 'center'
        }}>
          {Array.from({ length: totalVisibleBuckets }).map((_, i) => {
            const isActive = i === activeBucket;
            return (<div key={i} style={{
                    height: '40px',
                    backgroundColor: isActive ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${isActive ? '#818cf8' : 'rgba(255, 255, 255, 0.1)'}`,
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isActive ? '0 0 15px rgba(99, 102, 241, 0.4)' : 'none',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                }}>
                <span style={{ fontSize: '0.5rem', color: isActive ? '#fff' : '#475569', fontFamily: 'monospace' }}>
                  {isActive ? searchResult?.bucketId : `B-${i}`}
                </span>

                {/* Data tooltip logic could go here if we wanted to show hovering on buckets */}
              </div>);
        })}
        </div>

        {/* Legend / Status bar */}
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '2px' }}/>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Idle Bucket</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'rgba(99, 102, 241, 0.2)', border: '1px solid #818cf8', borderRadius: '2px', boxShadow: '0 0 5px rgba(99,102,241,0.5)' }}/>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Direct Hit (O(1))</span>
            </div>
          </div>
          
          <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>
            {searchResult ? `HASH(${searchResult.searchedCode}) → BUCKET_${searchResult.bucketId}` : 'WAITING FOR QUERY...'}
          </div>
        </div>
      </div>
    </Card>);
};
export default HashMapVisualizer;
