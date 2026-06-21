import React, { useReducer, useEffect } from 'react';
import { queueReducer, initialQueueState } from './reducer';
import QueueMetrics from './QueueMetrics';
import RequestForm from './RequestForm';
import ProcessingControls from './ProcessingControls';
import QueueVisualizer from './QueueVisualizer';
import FIFOProtocolSection from './FIFOProtocolSection';
import QueueHistory from './QueueHistory';
import QueueAnalytics from './QueueAnalytics';
import { useToast } from '../../context/ToastContext';
const CheckoutQueue = () => {
    const [state, dispatch] = useReducer(queueReducer, initialQueueState);
    const { addToast } = useToast();
    const handleEnqueue = (vendorName, vendorId, orderValue, priority, productCount) => {
        dispatch({ type: 'ENQUEUE', payload: { vendorName, vendorId, orderValue, priority, productCount } });
        addToast(`Request from ${vendorName} added to the REAR of the queue.`, 'success');
    };
    const handleProcessNext = () => {
        if (state.queue.length === 0)
            return;
        dispatch({ type: 'PROCESS_NEXT' });
        addToast('Dequeued from FRONT. Now processing.', 'info');
    };
    const handleCompleteCurrent = () => {
        if (!state.processingItem)
            return;
        dispatch({ type: 'COMPLETE_CURRENT' });
        addToast('Processing completed successfully.', 'success');
    };
    // Analytics TICK
    useEffect(() => {
        const interval = setInterval(() => {
            dispatch({ type: 'TICK_ANALYTICS' });
        }, 5000); // Every 5 seconds, sample the queue length for the area chart
        return () => clearInterval(interval);
    }, []);
    return (<div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Checkout Queue Engine</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Process wholesale purchase requests in exact order of arrival using a FIFO Queue.</p>
      </div>

      <QueueMetrics state={state}/>

      <FIFOProtocolSection />

      <QueueVisualizer queue={state.queue}/>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem', marginTop: '1.5rem' }}>
        <RequestForm onEnqueue={handleEnqueue}/>
        <ProcessingControls processingItem={state.processingItem} isQueueEmpty={state.queue.length === 0} onProcessNext={handleProcessNext} onCompleteCurrent={handleCompleteCurrent}/>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <QueueAnalytics state={state}/>
      </div>

      <QueueHistory history={state.history}/>

    </div>);
};
export default CheckoutQueue;
