import React, { useState, useMemo } from 'react';
import CatalogHeader from './CatalogHeader';
import CatalogStats from './CatalogStats';
import AnalyticsSection from './AnalyticsSection';
import SupplierDrawer from './SupplierDrawer';
import DataTable from '../../components/ui/DataTable';
import Card from '../../components/ui/Card';
import StatBadge from '../../components/ui/StatBadge';
import { products, suppliers } from '../../data/supplierMockData';
const SupplierCatalog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedReliability, setSelectedReliability] = useState('');
    const [sortKey, setSortKey] = useState('name');
    const [sortDirection, setSortDirection] = useState('asc');
    const [selectedSupplierId, setSelectedSupplierId] = useState(null);
    const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))), []);
    const handleSort = (key) => {
        if (sortKey === key) {
            setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
        }
        else {
            setSortKey(key);
            setSortDirection('asc');
        }
    };
    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.supplierName.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCat = selectedCategory ? p.category === selectedCategory : true;
            let matchesRel = true;
            if (selectedReliability) {
                if (selectedReliability === 'excellent')
                    matchesRel = p.supplierReliability >= 90;
                else if (selectedReliability === 'good')
                    matchesRel = p.supplierReliability >= 75 && p.supplierReliability < 90;
                else if (selectedReliability === 'average')
                    matchesRel = p.supplierReliability >= 60 && p.supplierReliability < 75;
                else if (selectedReliability === 'risky')
                    matchesRel = p.supplierReliability < 60;
            }
            return matchesSearch && matchesCat && matchesRel;
        }).sort((a, b) => {
            let aVal = a[sortKey];
            let bVal = b[sortKey];
            if (typeof aVal === 'string') {
                return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
            }
            return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
        });
    }, [searchQuery, selectedCategory, selectedReliability, sortKey, sortDirection]);
    // We are not implementing full pagination logic here due to code size, but showing all filtered is fine for now,
    // or we can just slice it for a cleaner UI if there are too many. Let's show first 50.
    const paginatedProducts = filteredProducts.slice(0, 50);
    const stats = {
        totalProducts: products.length,
        totalSuppliers: suppliers.length,
        avgReliability: suppliers.reduce((acc, s) => acc + s.reliabilityScore, 0) / suppliers.length,
        lowStockCount: products.filter(p => p.stock < 100).length
    };
    const columns = [
        { key: 'id', header: 'Product ID' },
        { key: 'name', header: 'Product Name', sortable: true },
        { key: 'category', header: 'Category' },
        { key: 'supplierName', header: 'Supplier' },
        {
            key: 'supplierReliability',
            header: 'Reliability',
            sortable: true,
            render: (item) => {
                const score = item.supplierReliability;
                let color = 'var(--danger-color)';
                if (score >= 90) {
                    color = 'var(--success-color)';
                }
                else if (score >= 75) {
                    color = 'var(--primary-color)';
                }
                else if (score >= 60) {
                    color = 'var(--warning-color)';
                }
                return (<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '120px' }}>
            <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${score}%`, backgroundColor: color }}/>
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color }}>{score}%</span>
          </div>);
            }
        },
        {
            key: 'supplierWeight',
            header: 'Weight',
            sortable: true,
            render: (item) => (<span>Tier {item.supplierWeight}</span>)
        },
        {
            key: 'unitPrice',
            header: 'Price',
            sortable: true,
            render: (item) => `$${item.unitPrice.toFixed(2)}`
        },
        { key: 'stock', header: 'Stock', sortable: true },
        { key: 'lastUpdated', header: 'Last Updated' },
        {
            key: 'status',
            header: 'Status',
            render: (item) => {
                let trend = 'neutral';
                if (item.status === 'Active')
                    trend = 'up';
                else if (item.status === 'Discontinued' || item.status === 'Out of Stock')
                    trend = 'down';
                return <StatBadge trend={trend} value={item.status}/>;
            }
        }
    ];
    const selectedSupplier = useMemo(() => {
        return suppliers.find(s => s.id === selectedSupplierId) || null;
    }, [selectedSupplierId]);
    return (<div className="animate-fade-in">
      <CatalogHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} selectedReliability={selectedReliability} setSelectedReliability={setSelectedReliability} categories={categories}/>

      <CatalogStats {...stats}/>

      <AnalyticsSection suppliers={suppliers} products={products}/>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.2rem' }}>Product Directory</h2>
          <span className="text-muted" style={{ fontSize: '0.9rem' }}>Showing {paginatedProducts.length} of {filteredProducts.length} results</span>
        </div>
        <DataTable data={paginatedProducts} columns={columns} sortKey={sortKey} sortDirection={sortDirection} onSort={handleSort} onRowClick={(item) => setSelectedSupplierId(item.supplierId)}/>
      </Card>

      <SupplierDrawer isOpen={!!selectedSupplierId} onClose={() => setSelectedSupplierId(null)} supplier={selectedSupplier}/>
    </div>);
};
export default SupplierCatalog;
