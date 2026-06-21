import React from 'react';
const Placeholder = ({ title, description, icon }) => {
    return (<div className="animate-fade-in" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ textAlign: 'center', maxWidth: '500px', padding: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>
          {icon}
        </div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h2>
        <p className="text-muted" style={{ lineHeight: '1.6' }}>
          {description}
        </p>
        <button style={{
            marginTop: '2rem',
            padding: '0.75rem 1.5rem',
            backgroundColor: 'var(--primary-color)',
            color: '#fff',
            borderRadius: 'var(--radius-md)',
            fontWeight: 500,
            transition: 'background-color 0.2s ease'
        }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}>
          View Documentation
        </button>
      </div>
    </div>);
};
export default Placeholder;
