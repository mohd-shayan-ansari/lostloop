import React from 'react';
import { Sparkles, ArrowRight, ShieldAlert, QrCode } from 'lucide-react';
import type { BelongingItem } from '../types';

interface DemoBannerProps {
  currentView: 'OWNER' | 'FINDER';
  setCurrentView: (view: 'OWNER' | 'FINDER') => void;
  openRegisterModal: () => void;
  items: BelongingItem[];
  onMarkLostSample: () => void;
  onSimulateScan: () => void;
}

export const DemoBanner: React.FC<DemoBannerProps> = ({
  openRegisterModal,
  onMarkLostSample,
  onSimulateScan,
}) => {
  return (
    <div style={{
      background: 'linear-gradient(90deg, rgba(0, 242, 254, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
      borderBottom: '1px solid rgba(0, 242, 254, 0.2)',
      padding: '0.65rem 1.5rem',
      fontSize: '0.85rem',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={16} color="#00f2fe" />
          <span style={{ fontWeight: 700, color: '#f3f4f6' }}>Hackathon Demo Flow Shortcut:</span>
          <span style={{ color: '#9ca3af' }}>Follow 3 quick steps to present the full core journey!</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {/* Step 1 */}
          <button
            onClick={openRegisterModal}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '6px',
              padding: '0.3rem 0.65rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <span style={{ background: '#00f2fe', color: '#000', borderRadius: '50%', width: '16px', height: '16px', fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>1</span>
            Register Item
          </button>

          <ArrowRight size={12} color="#6b7280" />

          {/* Step 2 */}
          <button
            onClick={onMarkLostSample}
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              color: '#f87171',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '6px',
              padding: '0.3rem 0.65rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <span style={{ background: '#ef4444', color: '#fff', borderRadius: '50%', width: '16px', height: '16px', fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>2</span>
            <ShieldAlert size={12} />
            Mark LOST
          </button>

          <ArrowRight size={12} color="#6b7280" />

          {/* Step 3 */}
          <button
            onClick={onSimulateScan}
            style={{
              background: 'rgba(139, 92, 246, 0.2)',
              color: '#c084fc',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              borderRadius: '6px',
              padding: '0.3rem 0.65rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <span style={{ background: '#8b5cf6', color: '#fff', borderRadius: '50%', width: '16px', height: '16px', fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>3</span>
            <QrCode size={12} />
            Simulate Finder Scan
          </button>
        </div>
      </div>
    </div>
  );
};
