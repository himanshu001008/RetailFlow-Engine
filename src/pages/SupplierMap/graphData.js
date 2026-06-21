// Requirements: 50 suppliers, 20 warehouses, 10 distribution centers, 25 retail hubs
const NUM_SUPPLIERS = 50;
const NUM_WAREHOUSES = 20;
const NUM_DIST_CENTERS = 10;
const NUM_RETAIL_HUBS = 25;
const generateNodes = () => {
    const nodes = [];
    for (let i = 0; i < NUM_SUPPLIERS; i++) {
        nodes.push({ id: `SUP-${i}`, name: `Supplier ${i}`, type: 'Supplier', activeConnections: 0, totalCapacity: Math.floor(Math.random() * 500) + 100, performanceScore: Math.floor(Math.random() * 30) + 70 });
    }
    for (let i = 0; i < NUM_WAREHOUSES; i++) {
        nodes.push({ id: `WH-${i}`, name: `Warehouse ${i}`, type: 'Warehouse', activeConnections: 0, totalCapacity: Math.floor(Math.random() * 5000) + 1000, performanceScore: Math.floor(Math.random() * 20) + 80 });
    }
    for (let i = 0; i < NUM_DIST_CENTERS; i++) {
        nodes.push({ id: `DC-${i}`, name: `Dist Center ${i}`, type: 'Distribution Center', activeConnections: 0, totalCapacity: Math.floor(Math.random() * 10000) + 5000, performanceScore: Math.floor(Math.random() * 15) + 85 });
    }
    for (let i = 0; i < NUM_RETAIL_HUBS; i++) {
        nodes.push({ id: `RET-${i}`, name: `Retail Hub ${i}`, type: 'Retail Hub', activeConnections: 0, totalCapacity: Math.floor(Math.random() * 1000) + 200, performanceScore: Math.floor(Math.random() * 10) + 90 });
    }
    return nodes;
};
const generateLinks = (nodes) => {
    const links = [];
    const suppliers = nodes.filter(n => n.type === 'Supplier');
    const warehouses = nodes.filter(n => n.type === 'Warehouse');
    const dcs = nodes.filter(n => n.type === 'Distribution Center');
    const retails = nodes.filter(n => n.type === 'Retail Hub');
    const addLink = (source, target) => {
        // Randomize status based on probability
        const rand = Math.random();
        const status = rand > 0.95 ? 'Maintenance' : (rand > 0.85 ? 'Congested' : 'Active');
        links.push({
            id: `${source}-${target}`,
            source,
            target,
            routeDistance: Math.floor(Math.random() * 1000) + 50,
            routeCost: Math.floor(Math.random() * 5000) + 500,
            capacity: Math.floor(Math.random() * 1000) + 100,
            status
        });
    };
    // 1. Connect Suppliers -> Warehouses (Each supplier connects to 1-3 random warehouses)
    suppliers.forEach(s => {
        const numConnections = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < numConnections; i++) {
            const wh = warehouses[Math.floor(Math.random() * warehouses.length)];
            addLink(s.id, wh.id);
        }
    });
    // 2. Connect Warehouses -> Dist Centers (Each warehouse connects to 1-2 dist centers)
    warehouses.forEach(w => {
        const numConnections = Math.floor(Math.random() * 2) + 1;
        for (let i = 0; i < numConnections; i++) {
            const dc = dcs[Math.floor(Math.random() * dcs.length)];
            addLink(w.id, dc.id);
        }
    });
    // 3. Connect Dist Centers -> Retail Hubs (Each dist center connects to 3-6 retail hubs)
    dcs.forEach(dc => {
        const numConnections = Math.floor(Math.random() * 4) + 3;
        for (let i = 0; i < numConnections; i++) {
            const ret = retails[Math.floor(Math.random() * retails.length)];
            addLink(dc.id, ret.id);
        }
    });
    // 4. Ensure all Retail Hubs are connected to at least one Dist Center
    retails.forEach(r => {
        const isConnected = links.some(l => l.target === r.id);
        if (!isConnected) {
            const dc = dcs[Math.floor(Math.random() * dcs.length)];
            addLink(dc.id, r.id);
        }
    });
    return links;
};
export const getMockGraphData = () => {
    const nodes = generateNodes();
    const links = generateLinks(nodes);
    // Update activeConnections
    links.forEach(l => {
        const sourceNode = nodes.find(n => n.id === l.source);
        const targetNode = nodes.find(n => n.id === l.target);
        if (sourceNode)
            sourceNode.activeConnections++;
        if (targetNode)
            targetNode.activeConnections++;
    });
    return { nodes, links };
};
