// Simple hash function to map a string to a bucket index (0 to 9999)
export const hashFunction = (str, maxBuckets = 10000) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash) % maxBuckets;
};
// Generate 10,000 mock transactions securely and fast
export const generateDatabase = () => {
    const vendors = ['Acme Corp', 'Global Supplies', 'RetailX', 'Prime Logistics', 'Apex Vendors', 'Wholesale Pro', 'Nexus Goods', 'Meridian Supply', 'Vertex Distributions'];
    const statuses = ['Verified', 'Verified', 'Verified', 'Verified', 'Pending', 'Invalid']; // Skewed towards verified
    const db = {};
    const sampleCodes = [];
    for (let i = 0; i < 10000; i++) {
        // Generate an Auth Code e.g., AUTH-XYZ987-102
        const codePart1 = Math.random().toString(36).substring(2, 6).toUpperCase();
        const codePart2 = Math.random().toString(36).substring(2, 6).toUpperCase();
        const authCode = `AUTH-${codePart1}-${codePart2}`;
        const transaction = {
            authCode,
            transactionId: `TXN-90${Math.floor(100000 + Math.random() * 900000)}`,
            vendorName: vendors[Math.floor(Math.random() * vendors.length)],
            amount: Math.floor(Math.random() * 50000) + 100, // 100 to 50100
            status: statuses[Math.floor(Math.random() * statuses.length)],
            date: new Date(Date.now() - Math.random() * 10000000000).toISOString() // Random date within last few months
        };
        db[authCode] = transaction;
        if (sampleCodes.length < 5 && transaction.status === 'Verified') {
            sampleCodes.push(authCode);
        }
    }
    // Add one guaranteed pending and invalid for demo purposes
    const pendingCode = 'AUTH-PEND-1234';
    db[pendingCode] = { authCode: pendingCode, transactionId: 'TXN-90999998', vendorName: 'Demo Vendor', amount: 500, status: 'Pending', date: new Date().toISOString() };
    sampleCodes.push(pendingCode);
    const invalidCode = 'AUTH-FAIL-0000';
    db[invalidCode] = { authCode: invalidCode, transactionId: 'TXN-90999999', vendorName: 'Demo Vendor', amount: 500, status: 'Invalid', date: new Date().toISOString() };
    sampleCodes.push(invalidCode);
    return { database: db, sampleCodes };
};
