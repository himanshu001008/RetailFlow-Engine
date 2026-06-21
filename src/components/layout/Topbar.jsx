import React from 'react';
import { Bell, Search, Moon, Sun, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
const Topbar = () => {
    const { theme, toggleTheme } = useTheme();
    return (<header style={{
            height: 'var(--topbar-height)',
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            transition: 'background-color 0.3s ease, border-color 0.3s ease',
            position: 'sticky',
            top: 0,
            zIndex: 10
        }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button style={{ color: 'var(--text-secondary)' }} className="mobile-menu-btn">
          <Menu size={24}/>
        </button>
        <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--bg-primary)',
            borderRadius: 'var(--radius-lg)',
            padding: '0.5rem 1rem',
            border: '1px solid var(--border-color)',
            width: '300px'
        }}>
          <Search size={18} style={{ color: 'var(--text-muted)', marginRight: '0.5rem' }}/>
          <input type="text" placeholder="Search across modules..." style={{
            border: 'none',
            background: 'transparent',
            outline: 'none',
            color: 'var(--text-primary)',
            width: '100%',
            fontSize: '0.9rem'
        }}/>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <button onClick={toggleTheme} style={{
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-primary)',
            transition: 'background-color 0.2s ease'
        }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-primary)'}>
          {theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}
        </button>
        
        <button style={{
            color: 'var(--text-secondary)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-primary)',
            transition: 'background-color 0.2s ease'
        }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-primary)'}>
          <Bell size={20}/>
          <span style={{
            position: 'absolute',
            top: '8px',
            right: '10px',
            width: '8px',
            height: '8px',
            backgroundColor: 'var(--danger-color)',
            borderRadius: '50%',
            border: '2px solid var(--bg-primary)'
        }}></span>
        </button>
      </div>
    </header>);
};
export default Topbar;
