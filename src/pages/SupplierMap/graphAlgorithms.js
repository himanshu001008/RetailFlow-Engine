// Generates an array of steps representing the state of the graph at each frame of the BFS animation
export const generateBFSTraversal = (data, startNodeId) => {
    const steps = [];
    const visitedNodes = new Set();
    const visitedLinks = new Set();
    const queue = [startNodeId];
    visitedNodes.add(startNodeId);
    steps.push({
        visitedNodes: new Set(visitedNodes),
        visitedLinks: new Set(visitedLinks),
        sequenceAddition: [startNodeId]
    });
    while (queue.length > 0) {
        // Process one "layer" (all nodes currently in queue) for a more dramatic BFS pulse effect
        const layerSize = queue.length;
        const sequenceAddition = [];
        for (let i = 0; i < layerSize; i++) {
            const currentId = queue.shift();
            // Find all connected edges and their target nodes
            const outgoingEdges = data.links.filter(l => l.source === currentId || l.target === currentId);
            for (const edge of outgoingEdges) {
                const neighborId = edge.source === currentId ? edge.target : edge.source;
                if (!visitedNodes.has(neighborId)) {
                    visitedNodes.add(neighborId);
                    visitedLinks.add(edge.id);
                    queue.push(neighborId);
                    sequenceAddition.push(neighborId);
                }
                else if (!visitedLinks.has(edge.id)) {
                    // If we've seen the node but not the edge, it's a cross-edge
                    visitedLinks.add(edge.id);
                }
            }
        }
        // Snapshot the layer
        steps.push({
            visitedNodes: new Set(visitedNodes),
            visitedLinks: new Set(visitedLinks),
            sequenceAddition
        });
    }
    return steps;
};
// Generates an array of steps for DFS animation
export const generateDFSTraversal = (data, startNodeId) => {
    const steps = [];
    const visitedNodes = new Set();
    const visitedLinks = new Set();
    // Build adjacency list for fast lookup
    const adj = {};
    data.nodes.forEach(n => adj[n.id] = []);
    data.links.forEach(l => {
        adj[l.source].push({ target: l.target, edgeId: l.id });
        // If it's directed we wouldn't add the reverse, but for DFS traversal visualization
        // we often treat it as undirected or at least traversable both ways to explore the whole component
        adj[l.target].push({ target: l.source, edgeId: l.id });
    });
    const dfs = (nodeId) => {
        visitedNodes.add(nodeId);
        steps.push({
            visitedNodes: new Set(visitedNodes),
            visitedLinks: new Set(visitedLinks),
            sequenceAddition: [nodeId]
        });
        const neighbors = adj[nodeId] || [];
        for (const neighbor of neighbors) {
            if (!visitedNodes.has(neighbor.target)) {
                visitedLinks.add(neighbor.edgeId);
                dfs(neighbor.target);
            }
        }
    };
    dfs(startNodeId);
    return steps;
};
