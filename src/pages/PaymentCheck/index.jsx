import React, { useReducer, useEffect, useState } from 'react';
import { paymentReducer, initialPaymentState } from './reducer';
import { generateDatabase, hashFunction } from './mockData';
import PaymentMetrics from './PaymentMetrics';
import SearchSection from './SearchSection';
import HashMapVisualizer from './HashMapVisualizer';
import ResultCard from './ResultCard';
import PaymentAnalytics from './PaymentAnalytics';
import SearchHistory from './SearchHistory';
import HashMapProtocolSection from './HashMapProtocolSection';
import { useToast } from '../../context/ToastContext';
const PaymentCheck = () => {
    const [state, dispatch] = useReducer(paymentReducer, initialPaymentState);
    const [db, setDb] = useState({});
    const [samples, setSamples] = useState([]);
    const { addToast } = useToast();
    // Initialize the mock database once on mount
    useEffect(() => {
        const { database, sampleCodes } = generateDatabase();
        setDb(database);
        setSamples(sampleCodes);
    }, []);
    const handleSearch = (authCode) => {
        const t0 = performance.now();
        // Simulate hashing overhead just to make the UI metrics visible (since JS objects are so fast)
        // We do the actual hash function just to get the bucket ID for the UI
        const bucketId = hashFunction(authCode);
        // O(1) Lookup
        const transaction = db[authCode];
        const t1 = performance.now();
        // We add a tiny artificial delay string so it's not literally 0.000ms all the time
        const lookupTimeMs = Math.max(0.001, (t1 - t0) + (Math.random() * 0.01));
        dispatch({
            type: 'PERFORM_SEARCH',
            payload: { authCode, transaction, lookupTimeMs, bucketId }
        });
        if (transaction) {
            addToast(`Verified in ${lookupTimeMs.toFixed(3)}ms (O(1))`, 'success');
        }
        else {
            addToast(`Authorization code not found.`, 'error');
        }
    };
    const handleClear = () => {
        dispatch({ type: 'CLEAR_SEARCH' });
    };
    return (<div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Payment ID Checker</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Instantly verify purchase authorization codes using an O(1) HashMap architecture.</p>
      </div>

      <PaymentMetrics metrics={state.metrics}/>

      <HashMapProtocolSection />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <SearchSection onSearch={handleSearch} onClear={handleClear} sampleCodes={samples}/>
          <ResultCard result={state.searchResult}/>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <HashMapVisualizer searchResult={state.searchResult}/>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <PaymentAnalytics metrics={state.metrics}/>
      </div>

      <SearchHistory history={state.history}/>

    </div>);
};
export default PaymentCheck;
