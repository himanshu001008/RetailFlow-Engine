// A fixed, aesthetically pleasing 10-node layout distributed nicely in a 100x100 grid.
// Node coordinates are in percentages to allow the SVG to scale responsively.
export const initialNodes = [
    { id: 'W-NORTH', label: 'North Warehouse', type: 'Warehouse', x: 20, y: 15 },
    { id: 'D-ALPHA', label: 'Dist. Alpha', type: 'Distribution', x: 50, y: 10 },
    { id: 'R-EAST', label: 'East Retail', type: 'Retail', x: 85, y: 30 },
    { id: 'R-WEST', label: 'West Retail', type: 'Retail', x: 10, y: 50 },
    { id: 'D-CENTRAL', label: 'Central Hub', type: 'Distribution', x: 45, y: 45 },
    { id: 'W-MEGA', label: 'Mega Warehouse', type: 'Warehouse', x: 75, y: 60 },
    { id: 'D-BETA', label: 'Dist. Beta', type: 'Distribution', x: 30, y: 75 },
    { id: 'R-SOUTH', label: 'South Retail', type: 'Retail', x: 15, y: 90 },
    { id: 'D-GAMMA', label: 'Dist. Gamma', type: 'Distribution', x: 55, y: 85 },
    { id: 'W-PORT', label: 'Port Warehouse', type: 'Warehouse', x: 85, y: 95 },
];
export const initialEdges = [
    // North connected to Alpha & West
    { id: 'W-NORTH-D-ALPHA', source: 'W-NORTH', target: 'D-ALPHA', weight: 4 },
    { id: 'W-NORTH-R-WEST', source: 'W-NORTH', target: 'R-WEST', weight: 6 },
    { id: 'W-NORTH-D-CENTRAL', source: 'W-NORTH', target: 'D-CENTRAL', weight: 7 },
    // Alpha connected to East & Central
    { id: 'D-ALPHA-R-EAST', source: 'D-ALPHA', target: 'R-EAST', weight: 8 },
    { id: 'D-ALPHA-D-CENTRAL', source: 'D-ALPHA', target: 'D-CENTRAL', weight: 3 },
    // East connected to Mega
    { id: 'R-EAST-W-MEGA', source: 'R-EAST', target: 'W-MEGA', weight: 5 },
    // West connected to Beta & Central
    { id: 'R-WEST-D-BETA', source: 'R-WEST', target: 'D-BETA', weight: 4 },
    { id: 'R-WEST-D-CENTRAL', source: 'R-WEST', target: 'D-CENTRAL', weight: 5 },
    // Central connected to Mega, Beta, Gamma
    { id: 'D-CENTRAL-W-MEGA', source: 'D-CENTRAL', target: 'W-MEGA', weight: 6 },
    { id: 'D-CENTRAL-D-BETA', source: 'D-CENTRAL', target: 'D-BETA', weight: 5 },
    { id: 'D-CENTRAL-D-GAMMA', source: 'D-CENTRAL', target: 'D-GAMMA', weight: 4 },
    // Mega connected to Port & Gamma
    { id: 'W-MEGA-W-PORT', source: 'W-MEGA', target: 'W-PORT', weight: 7 },
    { id: 'W-MEGA-D-GAMMA', source: 'W-MEGA', target: 'D-GAMMA', weight: 3 },
    // Beta connected to South & Gamma
    { id: 'D-BETA-R-SOUTH', source: 'D-BETA', target: 'R-SOUTH', weight: 5 },
    { id: 'D-BETA-D-GAMMA', source: 'D-BETA', target: 'D-GAMMA', weight: 6 },
    // Gamma connected to Port & South
    { id: 'D-GAMMA-W-PORT', source: 'D-GAMMA', target: 'W-PORT', weight: 4 },
    { id: 'D-GAMMA-R-SOUTH', source: 'D-GAMMA', target: 'R-SOUTH', weight: 7 },
];
