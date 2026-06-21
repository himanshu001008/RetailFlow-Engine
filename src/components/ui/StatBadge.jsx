import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
const StatBadge = ({ trend, value }) => {
    const getStyles = () => {
        switch (trend) {
            case 'up':
                return { color: 'var(--success-color)', backgroundColor: 'rgba(16, 185, 129, 0.1)' };
            case 'down':
                return { color: 'var(--danger-color)', backgroundColor: 'rgba(239, 68, 68, 0.1)' };
            default:
                return { color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)' };
        }
    };
    const Icon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
    const styles = getStyles();
    return (<div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.25rem',
            padding: '0.25rem 0.5rem',
            borderRadius: '2rem',
            fontSize: '0.75rem',
            fontWeight: 600,
            ...styles
        }}>
      <Icon size={12}/>
      <span>{value}</span>
    </div>);
};
export default StatBadge;
