import { getMockGraphData } from './graphData';
// Computes graph metrics once
const calculateMetrics = (data) => {
    // Connected Components (simple BFS count)
    let connectedComponents = 0;
    const visited = new Set();
    // Create adjacency
    const adj = {};
    data.nodes.forEach(n => adj[n.id] = []);
    data.links.forEach(l => {
        adj[l.source].push(l.target);
        adj[l.target].push(l.source);
    });
    data.nodes.forEach(node => {
        if (!visited.has(node.id)) {
            connectedComponents++;
            // Run BFS to mark all connected
            const q = [node.id];
            visited.add(node.id);
            while (q.length > 0) {
                const curr = q.shift();
                for (const neighbor of adj[curr]) {
                    if (!visited.has(neighbor)) {
                        visited.add(neighbor);
                        q.push(neighbor);
                    }
                }
            }
        }
    });
    // Density = 2E / (V * (V - 1)) for undirected
    const V = data.nodes.length;
    const E = data.links.length;
    const density = V > 1 ? (2 * E) / (V * (V - 1)) : 0;
    // Most Connected Supplier
    const suppliers = data.nodes.filter(n => n.type === 'Supplier');
    const mostConnected = suppliers.sort((a, b) => b.activeConnections - a.activeConnections)[0];
    // Overall Health (Arbitrary formula based on connections and perf score)
    const avgPerf = data.nodes.reduce((sum, n) => sum + n.performanceScore, 0) / V;
    const healthScore = Math.min(100, (avgPerf * 0.7) + (connectedComponents === 1 ? 30 : 10));
    return {
        totalNodes: V,
        totalConnections: E,
        connectedComponents,
        networkHealthScore: Math.round(healthScore),
        networkDensity: density,
        mostConnectedSupplierId: mostConnected?.id || null
    };
};
const initialData = getMockGraphData();
export const initialMapState = {
    data: initialData,
    metrics: calculateMetrics(initialData),
    selectedNodeId: null,
    isTraversing: false,
    visitedNodes: new Set(),
    visitedLinks: new Set(),
    traversalAlgorithm: null,
    traversalSequence: [],
    executionTimeMs: null
};
export const mapReducer = (state, action) => {
    switch (action.type) {
        case 'SELECT_NODE':
            return { ...state, selectedNodeId: action.payload };
        case 'START_TRAVERSAL':
            return {
                ...state,
                isTraversing: true,
                traversalAlgorithm: action.payload.algo,
                executionTimeMs: action.payload.executionTimeMs,
                visitedNodes: new Set(),
                visitedLinks: new Set(),
                traversalSequence: []
            };
        case 'TRAVERSAL_STEP':
            return {
                ...state,
                visitedNodes: action.payload.visitedNodes,
                visitedLinks: action.payload.visitedLinks,
                traversalSequence: [...state.traversalSequence, ...action.payload.sequenceAddition]
            };
        case 'END_TRAVERSAL':
            return {
                ...state,
                isTraversing: false
            };
        case 'RESET_TRAVERSAL':
            return {
                ...state,
                isTraversing: false,
                traversalAlgorithm: null,
                visitedNodes: new Set(),
                visitedLinks: new Set(),
                traversalSequence: [],
                executionTimeMs: null
            };
        default:
            return state;
    }
};
