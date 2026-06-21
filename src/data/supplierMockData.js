// Helper to generate deterministic random numbers
const seedRandom = (seed) => {
    let value = seed;
    return function () {
        value = (value * 9301 + 49297) % 233280;
        return value / 233280;
    };
};
const random = seedRandom(42);
const generateSuppliers = () => {
    const companies = ['Global', 'Tech', 'Prime', 'Apex', 'Nexus', 'Quantum', 'Stellar', 'Vanguard', 'Pinnacle', 'Summit'];
    const suffixes = ['Industries', 'Corp', 'Logistics', 'Solutions', 'Holdings', 'Group', 'Enterprises', 'Trading', 'Supply', 'Network'];
    const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'];
    return Array.from({ length: 50 }, (_, i) => {
        const r1 = random();
        const r2 = random();
        const name = `${companies[Math.floor(r1 * companies.length)]} ${suffixes[Math.floor(r2 * suffixes.length)]} ${i + 1}`;
        const region = regions[Math.floor(random() * regions.length)];
        // Weighted reliability (more towards higher scores)
        const relBase = random();
        const reliabilityScore = relBase > 0.8 ? Math.floor(40 + random() * 20) : // 20% risky
            relBase > 0.5 ? Math.floor(60 + random() * 15) : // 30% average
                relBase > 0.2 ? Math.floor(75 + random() * 15) : // 30% good
                    Math.floor(90 + random() * 10); // 20% excellent
        const weight = reliabilityScore > 85 ? 1 : reliabilityScore > 70 ? 2 : 3;
        const history = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map(month => ({
            month,
            score: Math.min(100, Math.max(0, reliabilityScore + Math.floor((random() - 0.5) * 15)))
        }));
        const deliveryPerformance = Math.min(100, reliabilityScore + Math.floor(random() * 10));
        const deliveryHistory = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month) => ({
            month,
            rate: Math.min(100, Math.max(0, deliveryPerformance + Math.floor((random() - 0.5) * 12)))
        }));
        return {
            id: `SUP-${1000 + i}`,
            name,
            reliabilityScore,
            weight,
            contactEmail: `contact@${name.replace(/\s+/g, '').toLowerCase()}.com`,
            contactPhone: `+1 (555) ${Math.floor(100 + random() * 900)}-${Math.floor(1000 + random() * 9000)}`,
            region,
            totalProducts: 0,
            avgLeadTime: Math.floor(2 + random() * 12),
            deliveryPerformance,
            totalOrdersFulfilled: Math.floor(500 + random() * 10000),
            reliabilityHistory: history,
            deliveryHistory
        };
    });
};
export const suppliers = generateSuppliers();
const categories = ['Electronics', 'Apparel', 'Home & Garden', 'Health & Beauty', 'Automotive', 'Office Supplies', 'Food & Beverage', 'Industrial'];
const productAdjectives = ['Pro', 'Ultra', 'Smart', 'Eco', 'Advanced', 'Basic', 'Premium', 'Standard', 'Max', 'Lite'];
const productNouns = ['Widget', 'Module', 'Component', 'System', 'Unit', 'Device', 'Kit', 'Pack', 'Assembly', 'Frame'];
const generateProducts = () => {
    return Array.from({ length: 500 }, (_, i) => {
        const supplier = suppliers[Math.floor(random() * suppliers.length)];
        const r1 = random();
        const r2 = random();
        const cat = categories[Math.floor(random() * categories.length)];
        const name = `${cat.split(' ')[0]} ${productAdjectives[Math.floor(r1 * productAdjectives.length)]} ${productNouns[Math.floor(r2 * productNouns.length)]} v${Math.floor(1 + random() * 5)}`;
        const stock = Math.floor(random() * 1000);
        const r3 = random();
        const status = stock === 0 ? (r3 > 0.8 ? 'Discontinued' : 'Out of Stock') : stock < 100 ? 'Low Stock' : 'Active';
        supplier.totalProducts += 1;
        // Last updated within the last 30 days
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(random() * 30));
        return {
            id: `PRD-${10000 + i}`,
            name,
            category: cat,
            supplierId: supplier.id,
            supplierName: supplier.name,
            supplierReliability: supplier.reliabilityScore,
            supplierWeight: supplier.weight,
            unitPrice: Number((10 + random() * 990).toFixed(2)),
            stock,
            lastUpdated: date.toISOString().split('T')[0],
            status
        };
    });
};
export const products = generateProducts();
