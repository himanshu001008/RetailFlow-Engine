import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import SupplierCatalog from './pages/SupplierCatalog';
import MoneyUndo from './pages/MoneyUndo';
import CheckoutQueue from './pages/CheckoutQueue';
import PaymentCheck from './pages/PaymentCheck';
import InvoiceSort from './pages/InvoiceSort';
import ShippingRoute from './pages/ShippingRoute';
import WarehouseBalancer from './pages/WarehouseBalancer';
import SupplierMap from './pages/SupplierMap';
function App() {
    return (<Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />}/>
          <Route path="suppliers" element={<SupplierCatalog />}/>
          <Route path="money-undo" element={<MoneyUndo />}/>
          <Route path="checkout" element={<CheckoutQueue />}/>
          <Route path="payment-check" element={<PaymentCheck />}/>
          <Route path="invoices" element={<InvoiceSort />}/>
          <Route path="shipping-route" element={<ShippingRoute />}/>
          <Route path="warehouse-balancer" element={<WarehouseBalancer />}/>
          <Route path="supplier-map" element={<SupplierMap />}/>
        </Route>
      </Routes>
    </Router>);
}
export default App;
