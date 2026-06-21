import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Undo2, ShoppingCart, ShieldCheck, FileText, Map, Route, Boxes } from 'lucide-react';
const menuItems = [
    { path: '/', name: 'Dashboard', icon: <LayoutDashboard size={20}/> },
    { path: '/suppliers', name: 'Supplier Catalog Viewer', icon: <Users size={20}/> },
    { path: '/money-undo', name: 'Money Change Undo', icon: <Undo2 size={20}/> },
    { path: '/checkout', name: 'Checkout Queue', icon: <ShoppingCart size={20}/> },
    { path: '/payment-check', name: 'Payment ID Checker', icon: <ShieldCheck size={20}/> },
    { path: '/invoices', name: 'Invoice Value Sorter', icon: <FileText size={20}/> },
    { path: '/supplier-map', name: 'Supplier Map Hub', icon: <Map size={20}/> },
    { path: '/shipping-route', name: 'Cheapest Shipping Route', icon: <Route size={20}/> },
    { path: '/warehouse-balancer', name: 'Warehouse Loading Balancer', icon: <Boxes size={20}/> },
];
const Sidebar = () => {
    return (<aside style={{
            width: 'var(--sidebar-width)',
            height: '100vh',
            backgroundColor: 'var(--bg-secondary)',
            borderRight: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            transition: 'background-color 0.3s ease, border-color 0.3s ease'
        }}>
      <div style={{
            height: 'var(--topbar-height)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 1.5rem',
            borderBottom: '1px solid var(--border-color)',
        }}>
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            color: 'var(--primary-color)'
        }}>
          <Boxes size={28} strokeWidth={2.5}/>
          <span style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            color: 'var(--text-primary)'
        }}>RetailFlow</span>
        </div>
      </div>
      
      <nav style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 1rem' }}>
        <p style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontWeight: 600,
            color: 'var(--text-muted)',
            marginBottom: '1rem',
            paddingLeft: '0.75rem'
        }}>
          Modules
        </p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {menuItems.map((item) => (<li key={item.path}>
              <NavLink to={item.path} style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--primary-color)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                fontWeight: isActive ? 600 : 500,
                transition: 'all 0.2s ease',
                textDecoration: 'none'
            })}>
                {item.icon}
                {item.name}
              </NavLink>
            </li>))}
        </ul>
      </nav>
      
      <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
        <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 600
        }}>
             JD
           </div>
           <div>
             <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Jane Doe</p>
             <p className="text-muted" style={{ fontSize: '0.8rem' }}>Admin</p>
           </div>
        </div>
      </div>
    </aside>);
};
export default Sidebar;
