import React from 'react';
import Card from '../../components/ui/Card';
import { Download, Search } from 'lucide-react';
const CatalogHeader = ({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, selectedReliability, setSelectedReliability, categories }) => {
    return (<div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Supplier Catalog</h1>
          <p className="text-muted">Manage products, evaluate suppliers, and monitor inventory levels.</p>
        </div>
        <button style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.5rem 1rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', fontWeight: 500
        }}>
          <Download size={18}/>
          Export CSV
        </button>
      </div>

      <Card style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', padding: '1rem' }}>
        <div style={{
            flex: 1, minWidth: '250px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '0.5rem 1rem'
        }}>
          <Search size={18} style={{ color: 'var(--text-muted)', marginRight: '0.5rem' }}/>
          <input type="text" placeholder="Search by Product Name, ID, or Supplier..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--text-primary)' }}/>
        </div>

        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} style={{ padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select value={selectedReliability} onChange={(e) => setSelectedReliability(e.target.value)} style={{ padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }}>
          <option value="">All Reliability Scores</option>
          <option value="excellent">Excellent (90-100)</option>
          <option value="good">Good (75-89)</option>
          <option value="average">Average (60-74)</option>
          <option value="risky">Risky (&lt;60)</option>
        </select>
      </Card>
    </div>);
};
export default CatalogHeader;
