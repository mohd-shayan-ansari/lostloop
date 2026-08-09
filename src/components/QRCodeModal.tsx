import React, { useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Eye, ShieldCheck, Copy, Check, Download, Sparkles } from 'lucide-react';
import type { BelongingItem } from '../types';
import { getCategoryIcon } from './ItemCard';

interface QRCodeModalProps {
  item: BelongingItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSimulateFinderScan: (item: BelongingItem) => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({
  item,
  isOpen,
  onClose,
  onSimulateFinderScan,
}) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const baseUrl = window.location.origin + window.location.pathname;
  const qrTargetUrl = `${baseUrl}#/item/${item.id}`;

  const copyUrl = () => {
    navigator.clipboard.writeText(qrTargetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    const svgElement = document.getElementById('qr-svg-code');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `lostloop-qr-${item.id}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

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
        maxWidth: '480px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        {/* Header */}
        <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              background: 'rgba(225, 29, 72, 0.15)',
              color: '#e11d48',
              padding: '0.4rem',
              borderRadius: '8px',
            }}>
              {getCategoryIcon(item.category, 18)}
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#f43f5e', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                DIGITAL IDENTITY CREATED
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff' }}>
                {item.name}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#786f63', cursor: 'pointer', padding: '0.4rem' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Impressive Success Headline */}
        <div style={{
          textAlign: 'center',
          background: 'rgba(225, 29, 72, 0.08)',
          border: '1px solid rgba(225, 29, 72, 0.25)',
          borderRadius: '12px',
          padding: '0.65rem 1rem',
          width: '100%',
          fontSize: '0.85rem',
          fontWeight: 700,
          color: '#fff8f0',
          marginBottom: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.4rem',
        }}>
          <Sparkles size={16} color="#e11d48" />
          <span>"Your item now has a digital identity."</span>
        </div>

        {/* Printable Physical Tag Simulation Card */}
        <div className="qr-tag-card" style={{ marginBottom: '1.25rem' }}>
          <div className="qr-tag-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', color: '#e11d48' }}>
            <ShieldCheck size={18} color="#e11d48" />
            <span style={{ color: '#be123c', fontWeight: 800 }}>LOSTLOOP TAG</span>
          </div>
          <div className="qr-tag-sub">IF FOUND OR BLOCKING, SCAN TO REPORT</div>

          {/* QR Canvas Container */}
          <div style={{
            background: '#ffffff',
            padding: '1rem',
            borderRadius: '12px',
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)',
            display: 'inline-block',
            margin: '0 auto 0.85rem auto',
            border: '2px dashed rgba(225,29,72,0.2)',
          }}>
            <QRCodeSVG
              id="qr-svg-code"
              value={qrTargetUrl}
              size={170}
              level="H"
              includeMargin={false}
            />
          </div>

          <div style={{ fontSize: '0.78rem', color: '#14110f', fontWeight: 800, marginBottom: '0.15rem' }}>
            {item.name}
          </div>
          <div style={{ fontSize: '0.65rem', color: '#786f63', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
            ID: {item.id} • PRIVACY PROTECTED
          </div>
        </div>

        {/* Link / URL Quick Copy Bar */}
        <div style={{
          width: '100%',
          background: 'var(--bg-canvas)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '10px',
          padding: '0.5rem 0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
          gap: '0.5rem',
        }}>
          <span style={{
            fontSize: '0.75rem',
            color: '#a89f91',
            fontFamily: 'var(--font-mono)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: '300px',
          }}>
            {qrTargetUrl}
          </span>
          <button
            onClick={copyUrl}
            style={{
              background: copied ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 248, 240, 0.08)',
              color: copied ? '#10b981' : '#fff8f0',
              border: 'none',
              borderRadius: '6px',
              padding: '0.35rem 0.65rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Action Buttons: Download QR & View Item */}
        <div style={{ width: '100%', display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={handleDownloadQR}
            className="btn-secondary"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <Download size={16} />
            <span>Download QR</span>
          </button>

          <button
            onClick={() => onSimulateFinderScan(item)}
            className="btn-primary"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <Eye size={16} />
            <span>View Item Page</span>
          </button>
        </div>
      </div>
    </div>
  );
};
