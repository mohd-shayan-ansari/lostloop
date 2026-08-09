import React from 'react';
import { 
  Backpack, 
  Key, 
  Briefcase, 
  Laptop, 
  Smartphone, 
  Luggage, 
  Bike, 
  Car,
  Dog, 
  Shirt, 
  HelpCircle, 
  QrCode, 
  AlertTriangle, 
  CheckCircle, 
  RotateCcw,
  MessageSquare,
  Gift,
  Eye,
  Trash2
} from 'lucide-react';
import type { BelongingItem, ItemCategory } from '../types';

interface ItemCardProps {
  item: BelongingItem;
  reportsCount: number;
  onOpenQR: (item: BelongingItem) => void;
  onToggleStatus: (itemId: string, newStatus: BelongingItem['status']) => void;
  onViewReports: (item: BelongingItem) => void;
  onSimulateFinderView: (item: BelongingItem) => void;
  onDeleteItem: (itemId: string) => void;
}

export const getCategoryIcon = (category: ItemCategory, size: number = 18) => {
  switch (category) {
    case 'backpack': return <Backpack size={size} />;
    case 'keys': return <Key size={size} />;
    case 'wallet': return <Briefcase size={size} />;
    case 'laptop': return <Laptop size={size} />;
    case 'phone': return <Smartphone size={size} />;
    case 'luggage': return <Luggage size={size} />;
    case 'bicycle': return <Bike size={size} />;
    case 'vehicle': return <Car size={size} />;
    case 'pet': return <Dog size={size} />;
    case 'jacket': return <Shirt size={size} />;
    default: return <HelpCircle size={size} />;
  }
};

export const ItemCard: React.FC<ItemCardProps> = ({
  item,
  reportsCount,
  onOpenQR,
  onToggleStatus,
  onViewReports,
  onSimulateFinderView,
  onDeleteItem,
}) => {
  const isLost = item.status === 'LOST';
  const isRecovered = item.status === 'RECOVERED';
  const isVehicle = item.category === 'vehicle' || item.category === 'bicycle';

  return (
    <div className="saas-card" style={{
      padding: '1.35rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      borderColor: isLost ? 'rgba(244, 63, 94, 0.4)' : isRecovered ? 'rgba(224, 122, 95, 0.4)' : 'var(--border-subtle)',
      background: isLost ? 'linear-gradient(180deg, rgba(244, 63, 94, 0.08) 0%, #1c1815 100%)' : 'var(--bg-surface)',
    }}>
      {/* Top Header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              background: isLost ? 'rgba(244, 63, 94, 0.15)' : isVehicle ? 'rgba(245, 158, 11, 0.15)' : 'rgba(225, 29, 72, 0.15)',
              color: isLost ? '#f43f5e' : isVehicle ? '#fbbf24' : '#e11d48',
              padding: '0.55rem',
              borderRadius: '10px',
              border: `1px solid ${isLost ? 'rgba(244, 63, 94, 0.3)' : isVehicle ? 'rgba(245, 158, 11, 0.3)' : 'rgba(225, 29, 72, 0.3)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {getCategoryIcon(item.category, 20)}
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff8f0', marginBottom: '0.15rem' }}>
                {item.name}
              </h3>
              <div style={{ fontSize: '0.72rem', color: '#a89f91', fontFamily: 'var(--font-mono)' }}>
                ID: {item.id} {item.licensePlate ? `• Plate: ${item.licensePlate}` : ''}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span className={`badge-status ${item.status.toLowerCase()}`}>
              {isLost && <AlertTriangle size={12} />}
              {isRecovered && <CheckCircle size={12} />}
              {item.status}
            </span>

            <button
              onClick={() => onDeleteItem(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#786f63',
                cursor: 'pointer',
                padding: '0.2rem',
              }}
              title="Delete item"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {/* Item Description */}
        <p style={{ fontSize: '0.85rem', color: '#a89f91', marginBottom: '0.85rem', lineHeight: '1.45' }}>
          {item.description}
        </p>

        {item.rewardText && (
          <div style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            color: '#fbbf24',
            padding: '0.35rem 0.65rem',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            marginBottom: '0.85rem',
          }}>
            <Gift size={13} />
            {item.rewardText}
          </div>
        )}

        {/* Finder / Parking Alert Note */}
        <div style={{
          background: isVehicle ? 'rgba(245, 158, 11, 0.06)' : 'rgba(255, 248, 240, 0.03)',
          borderLeft: `3px solid ${isVehicle ? '#f59e0b' : '#e11d48'}`,
          padding: '0.5rem 0.75rem',
          borderRadius: '0 8px 8px 0',
          fontSize: '0.78rem',
          color: '#dfd7cc',
          marginBottom: '1rem',
        }}>
          <strong style={{ color: isVehicle ? '#f59e0b' : '#e11d48' }}>
            {isVehicle ? '🚗 Vehicle QR Alert Tag:' : 'Finder Privacy Note:'}
          </strong> "{item.privacyInstructions}"
        </div>
      </div>

      {/* Reports Notification Banner */}
      {reportsCount > 0 && (
        <div 
          onClick={() => onViewReports(item)}
          style={{
            background: 'rgba(224, 122, 95, 0.15)',
            border: '1px solid rgba(224, 122, 95, 0.35)',
            color: '#fef3c7',
            padding: '0.55rem 0.85rem',
            borderRadius: '8px',
            fontSize: '0.8rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <MessageSquare size={15} color="#e07a5f" />
            <span>{reportsCount} Report{reportsCount > 1 ? 's' : ''} Received</span>
          </div>
          <span style={{ fontSize: '0.72rem', color: '#f4a261', textDecoration: 'underline' }}>View Chat →</span>
        </div>
      )}

      {/* Action Footer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '0.85rem',
        borderTop: '1px solid rgba(244, 162, 97, 0.1)',
        gap: '0.5rem',
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            onClick={() => onOpenQR(item)}
            className="btn-secondary"
            style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem' }}
            title="View & Download QR Badge Tag"
          >
            <QrCode size={14} color="#e11d48" />
            <span>QR Code Tag</span>
          </button>

          <button
            onClick={() => onSimulateFinderView(item)}
            style={{
              background: 'transparent',
              border: '1px solid rgba(244, 162, 97, 0.15)',
              color: '#a89f91',
              borderRadius: '8px',
              padding: '0.45rem 0.65rem',
              fontSize: '0.78rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
            title="Test public scan page"
          >
            <Eye size={14} />
            <span>Scan Test</span>
          </button>
        </div>

        {/* Primary Status Toggle Action */}
        <div>
          {item.status === 'SAFE' && (
            <button
              onClick={() => onToggleStatus(item.id, 'LOST')}
              className="btn-danger"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
            >
              <AlertTriangle size={13} />
              Mark LOST
            </button>
          )}

          {item.status === 'LOST' && (
            <button
              onClick={() => onToggleStatus(item.id, 'RECOVERED')}
              className="btn-success"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
            >
              <CheckCircle size={13} />
              Mark RECOVERED
            </button>
          )}

          {item.status === 'RECOVERED' && (
            <button
              onClick={() => onToggleStatus(item.id, 'SAFE')}
              className="btn-secondary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
            >
              <RotateCcw size={13} />
              Set to SAFE
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
