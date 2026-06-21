import React from 'react';
import Card from '../../components/ui/Card';
import { Filter, SortAsc, SortDesc, Zap } from 'lucide-react';
import { getUniqueCategories, getUniqueSuppliers } from './mockData';
const ControlPanel = ({ state, onFilterCategory, onFilterSupplier, onAlgorithmSelect, onSortDirection, onExecuteSort }) => {
    const categories = ['All', ...getUniqueCategories(state.originalInvoices)];
    const suppliers = ['All', ...getUniqueSuppliers(state.originalInvoices)];
    return (<Card style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        
        {/* Filters */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18}/> Dataset Filters
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Category</label>
              <select value={state.categoryFilter} onChange={(e) => onFilterCategory(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} disabled={state.isSorting}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Supplier</label>
              <select value={state.supplierFilter} onChange={(e) => onFilterSupplier(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} disabled={state.isSorting}>
                {suppliers.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Sorting Controls */}
        <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '2rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={18}/> Sorting Engine Configuration
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Algorithm Selector</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['Quick Sort', 'Merge Sort', 'Heap Sort'].map(algo => (<button key={algo} onClick={() => onAlgorithmSelect(algo)} disabled={state.isSorting} style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                border: `1px solid ${state.selectedAlgorithm === algo ? 'var(--primary-color)' : 'var(--border-color)'}`,
                backgroundColor: state.selectedAlgorithm === algo ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-primary)',
                color: state.selectedAlgorithm === algo ? 'var(--primary-color)' : 'var(--text-secondary)',
                cursor: state.isSorting ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s'
            }}>
                    {algo}
                  </button>))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Direction</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => onSortDirection('desc')} disabled={state.isSorting} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: `1px solid ${state.sortDirection === 'desc' ? 'var(--primary-color)' : 'var(--border-color)'}`, backgroundColor: state.sortDirection === 'desc' ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-primary)', color: state.sortDirection === 'desc' ? 'var(--primary-color)' : 'var(--text-secondary)', cursor: state.isSorting ? 'not-allowed' : 'pointer' }}>
                    <SortDesc size={16}/> Highest First
                  </button>
                  <button onClick={() => onSortDirection('asc')} disabled={state.isSorting} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: `1px solid ${state.sortDirection === 'asc' ? 'var(--primary-color)' : 'var(--border-color)'}`, backgroundColor: state.sortDirection === 'asc' ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-primary)', color: state.sortDirection === 'asc' ? 'var(--primary-color)' : 'var(--text-secondary)', cursor: state.isSorting ? 'not-allowed' : 'pointer' }}>
                    <SortAsc size={16}/> Lowest First
                  </button>
                </div>
              </div>

              <button onClick={onExecuteSort} disabled={state.isSorting} style={{
            padding: '0.75rem 2rem',
            backgroundColor: state.isSorting ? 'var(--bg-tertiary)' : 'var(--primary-color)',
            color: state.isSorting ? 'var(--text-muted)' : '#fff',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            height: '46px',
            cursor: state.isSorting ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
        }}>
                {state.isSorting ? 'Sorting...' : 'Execute Sort'}
              </button>
            </div>

          </div>
        </div>

      </div>
    </Card>);
};
export default ControlPanel;
