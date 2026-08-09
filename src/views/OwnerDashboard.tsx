import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle, 
  Search, 
  PlusCircle, 
  MapPin, 
  MessageSquare,
  Activity,
  UserCheck
} from 'lucide-react';
import type { BelongingItem, FoundReport, ItemStatus } from '../types';
import { ItemCard } from '../components/ItemCard';
import { storage } from '../services/storage';

interface OwnerDashboardProps {
  items: BelongingItem[];
  reports: FoundReport[];
  openRegisterModal: () => void;
  openQRModal: (item: BelongingItem) => void;
  onUpdateStatus: (itemId: string, newStatus: ItemStatus) => void;
  onOpenChat: (report: FoundReport, item: BelongingItem) => void;
  onSimulateFinderView: (item: BelongingItem) => void;
  onDeleteItem: (itemId: string) => void;
}

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({
  items,
  reports,
  openRegisterModal,
  openQRModal,
  onUpdateStatus,
  onOpenChat,
  onSimulateFinderView,
  onDeleteItem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ItemStatus>('ALL');
  const [activeTab, setActiveTab] = useState<'ITEMS' | 'TIMELINE'>('ITEMS');

  const lostItemsCount = items.filter(i => i.status === 'LOST').length;
  const recoveredCount = items.filter(i => i.status === 'RECOVERED').length;
  const safeCount = items.filter(i => i.status === 'SAFE').length;

  const activities = storage.getActivities();

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === 'ALL' || item.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const handleStatusChangeWithConfetti = (itemId: string, newStatus: ItemStatus) => {
    if (newStatus === 'RECOVERED') {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e11d48', '#10b981', '#fbbf24', '#f4a261'],
      });
    }
    onUpdateStatus(itemId, newStatus);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }} className="animate-fade-in">
      
      {/* SaaS Statistics Metrics Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
        gap: '1rem',
      }}>
        {/* TOTAL ITEMS */}
        <div className="saas-card" style={{ padding: '1.2rem 1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#a89f91', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              TOTAL ITEMS
            </span>
            <ShieldCheck size={18} color="#e11d48" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff8f0', letterSpacing: '-0.03em' }}>
            {items.length}
          </div>
          <span style={{ fontSize: '0.72rem', color: '#786f63' }}>
            Protected digital identities
          </span>
        </div>

        {/* SAFE */}
        <div className="saas-card" style={{ padding: '1.2rem 1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#a89f91', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              SAFE
            </span>
            <CheckCircle size={18} color="#10b981" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#10b981', letterSpacing: '-0.03em' }}>
            {safeCount}
          </div>
          <span style={{ fontSize: '0.72rem', color: '#786f63' }}>
            Accounted for & secure
          </span>
        </div>

        {/* LOST */}
        <div className="saas-card" style={{
          padding: '1.2rem 1.35rem',
          borderColor: lostItemsCount > 0 ? 'rgba(244, 63, 94, 0.4)' : 'var(--border-subtle)',
          background: lostItemsCount > 0 ? 'rgba(244, 63, 94, 0.08)' : 'var(--bg-surface)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: lostItemsCount > 0 ? '#f43f5e' : '#a89f91', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              LOST
            </span>
            <AlertTriangle size={18} color={lostItemsCount > 0 ? '#f43f5e' : '#786f63'} />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: lostItemsCount > 0 ? '#f43f5e' : '#fff8f0', letterSpacing: '-0.03em' }}>
            {lostItemsCount}
          </div>
          <span style={{ fontSize: '0.72rem', color: lostItemsCount > 0 ? '#fda4af' : '#786f63' }}>
            {lostItemsCount > 0 ? 'Broadcasting scan alerts' : 'No items lost'}
          </span>
        </div>

        {/* RECOVERED / FOUND */}
        <div className="saas-card" style={{ padding: '1.2rem 1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#a89f91', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              RECOVERED
            </span>
            <UserCheck size={18} color="#f4a261" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#f4a261', letterSpacing: '-0.03em' }}>
            {recoveredCount}
          </div>
          <span style={{ fontSize: '0.72rem', color: '#786f63' }}>
            Reunited via Privacy Proxy
          </span>
        </div>
      </div>

      {/* Incoming Finder Reports Panel */}
      {reports.length > 0 && (
        <div className="saas-card" style={{ padding: '1.35rem', borderLeft: '4px solid #e07a5f' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquare size={18} color="#e07a5f" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff8f0' }}>
                Incoming Reports & Parking Alerts
              </h3>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#f4a261', background: 'rgba(244, 162, 97, 0.15)', padding: '0.2rem 0.65rem', borderRadius: '9999px', fontWeight: 700 }}>
              LIVE ACTIVITY FEED
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {reports.map(report => {
              const matchedItem = items.find(i => i.id === report.itemId);
              if (!matchedItem) return null;

              return (
                <div
                  key={report.id}
                  style={{
                    background: 'rgba(20, 17, 15, 0.7)',
                    border: '1px solid rgba(244, 162, 97, 0.25)',
                    borderRadius: '12px',
                    padding: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 800, color: '#fff8f0', fontSize: '0.95rem' }}>
                        {matchedItem.name}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: '#f4a261', fontWeight: 600 }}>
                        From {report.finderAlias}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.8rem', color: '#e11d48', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
                      <MapPin size={14} color="#e11d48" />
                      <span>{report.locationName}</span>
                    </div>

                    <p style={{ fontSize: '0.82rem', color: '#dfd7cc', fontStyle: 'italic' }}>
                      "{report.message}"
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenChat(report, matchedItem)}
                    className="btn-primary"
                    style={{
                      background: 'linear-gradient(135deg, #e11d48 0%, #be123c 100%)',
                      boxShadow: '0 4px 14px rgba(225, 29, 72, 0.35)',
                    }}
                  >
                    <MessageSquare size={15} />
                    <span>Open Live Chat</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Tabs: Belongings Grid vs Activity Timeline */}
      <div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}>
          {/* Section Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255, 248, 240, 0.03)', padding: '4px', borderRadius: '10px', border: '1px solid rgba(244, 162, 97, 0.15)' }}>
            <button
              onClick={() => setActiveTab('ITEMS')}
              style={{
                background: activeTab === 'ITEMS' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: activeTab === 'ITEMS' ? '#fff8f0' : '#a89f91',
                border: activeTab === 'ITEMS' ? '1px solid var(--border-medium)' : '1px solid transparent',
                borderRadius: '8px',
                padding: '0.45rem 1rem',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <ShieldCheck size={16} />
              Registered Belongings & Vehicles
            </button>

            <button
              onClick={() => setActiveTab('TIMELINE')}
              style={{
                background: activeTab === 'TIMELINE' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: activeTab === 'TIMELINE' ? '#fff8f0' : '#a89f91',
                border: activeTab === 'TIMELINE' ? '1px solid var(--border-medium)' : '1px solid transparent',
                borderRadius: '8px',
                padding: '0.45rem 1rem',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <Activity size={16} />
              Item History & Activity Timeline
            </button>
          </div>

          {activeTab === 'ITEMS' && (
            <button onClick={openRegisterModal} className="btn-primary">
              <PlusCircle size={17} />
              <span>Protect Belonging</span>
            </button>
          )}
        </div>

        {/* --- TAB 1: BELONGINGS GRID --- */}
        {activeTab === 'ITEMS' && (
          <div>
            {/* Search & Filter Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.85rem',
              marginBottom: '1.25rem',
            }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: '380px', minWidth: '240px' }}>
                <Search size={15} color="#786f63" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Search belongings by title or ID..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '10px',
                    padding: '0.6rem 0.85rem 0.6rem 2.4rem',
                    color: '#fff',
                    fontSize: '0.85rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {(['ALL', 'LOST', 'SAFE', 'RECOVERED'] as const).map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    style={{
                      background: statusFilter === st ? 'rgba(225, 29, 72, 0.15)' : 'rgba(255, 248, 240, 0.03)',
                      color: statusFilter === st ? '#f43f5e' : '#a89f91',
                      border: statusFilter === st ? '1px solid #e11d48' : '1px solid rgba(244, 162, 97, 0.12)',
                      borderRadius: '8px',
                      padding: '0.4rem 0.75rem',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="saas-card" style={{ padding: '3.5rem 2rem', textAlign: 'center' }}>
                <ShieldCheck size={48} color="#786f63" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
                  No items found
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#a89f91', marginBottom: '1.5rem' }}>
                  Register your belongings & vehicles to attach privacy-first QR code tags.
                </p>
                <button onClick={openRegisterModal} className="btn-primary">
                  <PlusCircle size={18} />
                  Protect Belonging Now
                </button>
              </div>
            ) : (
              <div className="items-grid">
                {filteredItems.map(item => {
                  const itemReports = reports.filter(r => r.itemId === item.id);
                  return (
                    <ItemCard
                      key={item.id}
                      item={item}
                      reportsCount={itemReports.length}
                      onOpenQR={openQRModal}
                      onToggleStatus={handleStatusChangeWithConfetti}
                      onViewReports={() => {
                        if (itemReports.length > 0) {
                          onOpenChat(itemReports[0], item);
                        }
                      }}
                      onSimulateFinderView={onSimulateFinderView}
                      onDeleteItem={onDeleteItem}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* --- TAB 2: ITEM HISTORY & ACTIVITY TIMELINE --- */}
        {activeTab === 'TIMELINE' && (
          <div className="saas-card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: '1.25rem' }}>
              Activity & Recovery Timeline
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative', paddingLeft: '1.5rem' }}>
              {/* Timeline Line */}
              <div style={{ position: 'absolute', left: '7px', top: '8px', bottom: '8px', width: '2px', background: 'rgba(244,162,97,0.15)' }} />

              {activities.map(act => (
                <div key={act.id} style={{ position: 'relative' }}>
                  {/* Circle Pin */}
                  <div style={{
                    position: 'absolute',
                    left: '-1.5rem',
                    top: '2px',
                    transform: 'translateX(-50%)',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: act.type === 'RECOVERED' ? '#10b981' : act.type === 'MARKED_LOST' ? '#f43f5e' : act.type === 'REPORTED_FOUND' ? '#f59e0b' : '#e11d48',
                    boxShadow: '0 0 10px rgba(0,0,0,0.5)',
                  }} />

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#fff' }}>
                        {act.title}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: '#786f63' }}>
                        {new Date(act.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.82rem', color: '#a89f91', marginTop: '0.2rem' }}>
                      {act.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
