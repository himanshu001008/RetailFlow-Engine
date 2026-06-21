export const runDijkstra = (nodes, edges, startNodeId, endNodeId) => {
    // 1. Build Adjacency List (undirected graph)
    const adj = {};
    nodes.forEach(n => adj[n.id] = []);
    edges.forEach(e => {
        adj[e.source].push({ target: e.target, weight: e.weight, edgeId: e.id });
        adj[e.target].push({ target: e.source, weight: e.weight, edgeId: e.id });
    });
    // 2. Initialize Distances and Previous pointers
    const distances = {};
    const previous = {};
    const unvisited = new Set();
    nodes.forEach(n => {
        distances[n.id] = Infinity;
        previous[n.id] = null;
        unvisited.add(n.id);
    });
    distances[startNodeId] = 0;
    // 3. Dijkstra's core loop
    while (unvisited.size > 0) {
        // Find unvisited node with smallest distance
        let currentMinNode = null;
        for (const nodeId of unvisited) {
            if (currentMinNode === null || distances[nodeId] < distances[currentMinNode]) {
                currentMinNode = nodeId;
            }
        }
        if (currentMinNode === null || distances[currentMinNode] === Infinity) {
            break; // Remaining nodes are unreachable
        }
        if (currentMinNode === endNodeId) {
            break; // Reached target!
        }
        unvisited.delete(currentMinNode);
        // Update neighbors
        for (const neighbor of adj[currentMinNode]) {
            if (unvisited.has(neighbor.target)) {
                const tentativeCost = distances[currentMinNode] + neighbor.weight;
                if (tentativeCost < distances[neighbor.target]) {
                    distances[neighbor.target] = tentativeCost;
                    previous[neighbor.target] = { nodeId: currentMinNode, edgeId: neighbor.edgeId };
                }
            }
        }
    }
    // 4. Backtrack to find the optimal path
    if (distances[endNodeId] === Infinity) {
        return null; // No path found
    }
    const activePathNodeIds = [];
    const activePathEdgeIds = [];
    let current = endNodeId;
    while (current !== null) {
        activePathNodeIds.unshift(current);
        const previousNode = previous[current];
        if (previousNode) {
            activePathEdgeIds.unshift(previousNode.edgeId);
            current = previousNode.nodeId;
        }
        else {
            current = null;
        }
    }
    return {
        activePathNodeIds,
        activePathEdgeIds,
        cost: distances[endNodeId]
    };
};
