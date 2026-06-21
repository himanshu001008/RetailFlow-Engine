import React, { useReducer } from 'react';
import { moneyReducer, initialMoneyState } from './reducer';
import MoneyMetrics from './MoneyMetrics';
import AdjustmentPanel from './AdjustmentPanel';
import StackVisualizer from './StackVisualizer';
import HistoryTimeline from './HistoryTimeline';
import MoneyAnalytics from './MoneyAnalytics';
import EducationalSection from './EducationalSection';
import { useToast } from '../../context/ToastContext';
const MoneyUndo = () => {
    const [state, dispatch] = useReducer(moneyReducer, initialMoneyState);
    const { addToast } = useToast();
    const handleApplyChange = (action, amount, reason, notes) => {
        dispatch({ type: 'APPLY_CHANGE', payload: { action, amount, reason, notes } });
        addToast(`${action} of $${amount.toLocaleString()} applied successfully.`, 'success');
    };
    const handleUndo = () => {
        if (state.stack.length === 0) {
            addToast('Cannot undo: Stack is empty.', 'error');
            return;
        }
        dispatch({ type: 'UNDO_LAST_CHANGE' });
        addToast('Successfully undid the last operation (LIFO).', 'info');
    };
    return (<div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Money Change & Undo</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Track and adjust financial balances with full Stack (LIFO) undo support.</p>
      </div>

      <MoneyMetrics state={state}/>

      <EducationalSection />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <AdjustmentPanel onApply={handleApplyChange} onUndo={handleUndo} isStackEmpty={state.stack.length === 0}/>
        <StackVisualizer stack={state.stack}/>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <MoneyAnalytics trendData={state.trendData}/>
      </div>

      <HistoryTimeline history={state.history}/>

    </div>);
};
export default MoneyUndo;
