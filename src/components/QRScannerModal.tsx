import React, { useState, useEffect } from 'react';
import { X, Camera, QrCode, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import type { BelongingItem } from '../types';
import { getCategoryIcon } from './ItemCard';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: BelongingItem[];
  onSelectScannedItem: (item: BelongingItem) => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({
  isOpen,
  onClose,
  items,
  onSelectScannedItem,
}) => {
  const [activeTab, setActiveTab] = useState<'SIMULATOR' | 'CAMERA'>('SIMULATOR');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1rem',
    }}>
      <div className="saas-modal animate-pop-in" style={{
        borderRadius: '24px',
        width: '100%',
        maxWidth: '520px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '1.75rem',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              background: 'rgba(225, 29, 72, 0.15)',
              color: '#e11d48',
              padding: '0.5rem',
              borderRadius: '10px',
            }}>
              <QrCode size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff8f0' }}>
                Scan LostLoop Tag
              </h2>
              <span style={{ fontSize: '0.78rem', color: '#a89f91' }}>
                Simulate camera scan or select a tag
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#786f63', cursor: 'pointer', padding: '0.4rem' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Mode Switcher */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          background: 'rgba(255, 248, 240, 0.04)',
          padding: '4px',
          borderRadius: '10px',
          border: '1px solid rgba(244, 162, 97, 0.15)',
          marginBottom: '1.25rem',
        }}>
          <button
            onClick={() => setActiveTab('SIMULATOR')}
            style={{
              flex: 1,
              background: activeTab === 'SIMULATOR' ? 'rgba(225, 29, 72, 0.18)' : 'transparent',
              color: activeTab === 'SIMULATOR' ? '#f43f5e' : '#a89f91',
              border: activeTab === 'SIMULATOR' ? '1px solid rgba(225, 29, 72, 0.3)' : '1px solid transparent',
              borderRadius: '8px',
              padding: '0.45rem',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
            }}
          >
            <Zap size={14} />
            Quick Demo Selector
          </button>

          <button
            onClick={() => setActiveTab('CAMERA')}
            style={{
              flex: 1,
              background: activeTab === 'CAMERA' ? 'rgba(225, 29, 72, 0.18)' : 'transparent',
              color: activeTab === 'CAMERA' ? '#f43f5e' : '#a89f91',
              border: activeTab === 'CAMERA' ? '1px solid rgba(225, 29, 72, 0.3)' : '1px solid transparent',
              borderRadius: '8px',
              padding: '0.45rem',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
            }}
          >
            <Camera size={14} />
            Camera Reticle View
          </button>
        </div>

        {activeTab === 'SIMULATOR' ? (
          <div>
            <div style={{ fontSize: '0.8rem', color: '#a89f91', marginBottom: '0.85rem' }}>
              Select a registered belonging tag to simulate scanning it with your smartphone camera:
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {items.map(item => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectScannedItem(item);
                    onClose();
                  }}
                  style={{
                    background: 'rgba(255, 248, 240, 0.03)',
                    border: '1px solid rgba(244, 162, 97, 0.12)',
                    borderRadius: '12px',
                    padding: '0.85rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#e11d48';
                    e.currentTarget.style.background = 'rgba(225, 29, 72, 0.08)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(244, 162, 97, 0.12)';
                    e.currentTarget.style.background = 'rgba(255, 248, 240, 0.03)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      background: 'rgba(225, 29, 72, 0.15)',
                      color: '#e11d48',
                      padding: '0.5rem',
                      borderRadius: '8px',
                    }}>
                      {getCategoryIcon(item.category, 18)}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#fff' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#786f63', fontFamily: 'var(--font-mono)' }}>
                        ID: {item.id}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className={`badge-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                    <ArrowRight size={16} color="#e11d48" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{
              width: '220px',
              height: '220px',
              border: '2px dashed #e11d48',
              borderRadius: '20px',
              margin: '0 auto 1.25rem auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(225, 29, 72, 0.05)',
              position: 'relative',
            }}>
              <Camera size={36} color="#e11d48" style={{ marginBottom: '0.5rem' }} />
              <span style={{ fontSize: '0.8rem', color: '#f43f5e', fontWeight: 700 }}>
                Align QR Code in Frame
              </span>
              <div style={{
                position: 'absolute',
                bottom: '10px',
                fontSize: '0.7rem',
                color: '#786f63',
              }}>
                Camera simulation active
              </div>
            </div>

            <p style={{ fontSize: '0.82rem', color: '#a89f91', marginBottom: '1.25rem' }}>
              Point camera at any physical LostLoop QR tag to open item report.
            </p>

            <button
              onClick={() => {
                if (items.length > 0) {
                  onSelectScannedItem(items[0]);
                  onClose();
                }
              }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <CheckCircle2 size={16} />
              Simulate Instant QR Camera Match
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
