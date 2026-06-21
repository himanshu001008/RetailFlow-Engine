const categories = ['Electronics', 'Home Goods', 'Apparel', 'Automotive', 'Industrial', 'Office Supplies'];
const suppliers = ['Acme Corp', 'Global Supplies', 'RetailX', 'Prime Logistics', 'Apex Vendors', 'Wholesale Pro', 'Nexus Goods'];
const products = [
    'Wireless Mouse', 'Ergonomic Keyboard', 'Office Chair', 'Desk Lamp', 'Monitor Stand',
    'USB-C Hub', 'Bluetooth Speaker', 'HD Webcam', 'Power Bank', 'Noise Cancelling Headphones',
    'Smart Thermostat', 'LED Bulb Pack', 'Coffee Maker', 'Electric Kettle', 'Blender',
    'Mens Cotton T-Shirt', 'Womens Running Shoes', 'Winter Jacket', 'Leather Belt', 'Denim Jeans',
    'Brake Pads Set', 'Motor Oil 5W-30', 'Windshield Wipers', 'Car Battery', 'Tire Pressure Gauge',
    'Safety Goggles', 'Work Gloves', 'Heavy Duty Tape', 'Pallet Jack', 'Steel Shelving'
];
export const generateInvoiceRecords = () => {
    const records = [];
    for (let i = 0; i < 500; i++) {
        const quantity = Math.floor(Math.random() * 990) + 10; // 10 to 1000
        const unitPrice = parseFloat((Math.random() * 495 + 5).toFixed(2)); // 5 to 500
        const totalValue = parseFloat((quantity * unitPrice).toFixed(2));
        records.push({
            id: `INV-${Math.floor(100000 + Math.random() * 900000)}`,
            productName: products[Math.floor(Math.random() * products.length)],
            supplier: suppliers[Math.floor(Math.random() * suppliers.length)],
            category: categories[Math.floor(Math.random() * categories.length)],
            quantity,
            unitPrice,
            totalValue,
            rank: 0 // Will be assigned after sort
        });
    }
    return records;
};
export const getUniqueCategories = (records) => Array.from(new Set(records.map(r => r.category))).sort();
export const getUniqueSuppliers = (records) => Array.from(new Set(records.map(r => r.supplier))).sort();
