export const mockKPIs = [
    { id: 1, title: 'Total Suppliers', value: '1,248', change: '+12%', trend: 'up' },
    { id: 2, title: 'Active Products', value: '45,892', change: '+5.4%', trend: 'up' },
    { id: 3, title: 'Pending Orders', value: '342', change: '-2.1%', trend: 'down' },
    { id: 4, title: 'Monthly Revenue', value: '$2.4M', change: '+18.2%', trend: 'up' },
];
export const mockRecentActivity = [
    { id: 1, action: 'Order #4892 Dispatched', time: '10 mins ago', status: 'success' },
    { id: 2, action: 'New Supplier Registered: TechNova', time: '1 hour ago', status: 'info' },
    { id: 3, action: 'Payment failed for Invoice #8991', time: '2 hours ago', status: 'error' },
    { id: 4, action: 'Warehouse A Capacity Alert', time: '3 hours ago', status: 'warning' },
    { id: 5, action: 'Stock Replenished: Category Electronics', time: '5 hours ago', status: 'success' },
];
export const mockSystemStatus = [
    { name: 'API Gateway', status: 'operational' },
    { name: 'Payment Gateway', status: 'operational' },
    { name: 'Logistics Sync', status: 'degraded' },
    { name: 'Supplier Portal', status: 'operational' },
];
