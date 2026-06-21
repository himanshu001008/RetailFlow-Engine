import React from 'react';
const ProgressBar = ({ value, max = 100, label }) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));
    let color = 'var(--danger-color)';
    if (percentage >= 90)
        color = 'var(--success-color)';
    else if (percentage >= 75)
        color = 'var(--primary-color)';
    else if (percentage >= 60)
        color = 'var(--warning-color)';
    return (<div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
      {label && (<div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 500 }}>
          <span>{label}</span>
          <span style={{ color }}>{value} / {max}</span>
        </div>)}
      <div style={{
            height: '8px',
            backgroundColor: 'var(--bg-tertiary)',
            borderRadius: '4px',
            overflow: 'hidden'
        }}>
        <div style={{
            height: '100%',
            width: `${percentage}%`,
            backgroundColor: color,
            borderRadius: '4px',
            transition: 'width 0.5s ease-out, background-color 0.3s ease'
        }}/>
      </div>
    </div>);
};
export default ProgressBar;
