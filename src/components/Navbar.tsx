import React from 'react';
import { Shield, QrCode, PlusCircle, RefreshCw, Eye, LayoutDashboard, Sparkles, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import type { BelongingItem, User } from '../types';

interface NavbarProps {
  currentView: 'LANDING' | 'OWNER' | 'FINDER';
  setCurrentView: (view: 'LANDING' | 'OWNER' | 'FINDER') => void;
  openRegisterModal: () => void;
  openScannerModal: () => void;
  openAuthModal: () => void;
  unreadReportsCount: number;
  onResetData: () => void;
  items: BelongingItem[];
  currentUser: User | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  openRegisterModal,
  openScannerModal,
  openAuthModal,
  unreadReportsCount,
  onResetData,
  currentUser,
  onLogout,
}) => {
  return (
    <header style={{
      background: '#14110f',
      borderBottom: '1px solid rgba(244, 162, 97, 0.15)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '0.75rem 1.5rem',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }} className="navbar-wrapper">
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentView('LANDING')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #e11d48 0%, #be123c 100%)',
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(225, 29, 72, 0.35)',
          }}>
            <Shield size={22} color="#ffffff" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{
                fontStyle: 'normal',
                fontWeight: 800,
                fontSize: '1.3rem',
                letterSpacing: '-0.03em',
                color: '#fff8f0',
              }}>
                LOSTLOOP
              </span>
              <span style={{
                fontSize: '0.62rem',
                fontWeight: 800,
                padding: '0.15rem 0.45rem',
                borderRadius: '4px',
                background: 'rgba(225, 29, 72, 0.15)',
                color: '#f43f5e',
                border: '1px solid rgba(225, 29, 72, 0.3)',
                letterSpacing: '0.05em',
              }}>
                PRIVACY PROXY
              </span>
            </div>
          </div>
        </div>

        {/* View Switcher & Auth Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }} className="navbar-actions">
          <div style={{
            background: 'rgba(255, 248, 240, 0.04)',
            padding: '3px',
            borderRadius: '10px',
            border: '1px solid rgba(244, 162, 97, 0.15)',
            display: 'flex',
            gap: '3px',
          }}>
            <button
              onClick={() => setCurrentView('LANDING')}
              style={{
                background: currentView === 'LANDING' ? 'rgba(225, 29, 72, 0.15)' : 'transparent',
                color: currentView === 'LANDING' ? '#f43f5e' : '#a89f91',
                border: currentView === 'LANDING' ? '1px solid rgba(225, 29, 72, 0.3)' : '1px solid transparent',
                borderRadius: '7px',
                padding: '0.4rem 0.75rem',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <Sparkles size={14} />
              Home
            </button>

            {/* ONLY SHOW DASHBOARD IF USER IS LOGGED IN! */}
            {currentUser && (
              <button
                onClick={() => setCurrentView('OWNER')}
                style={{
                  background: currentView === 'OWNER' ? 'rgba(225, 29, 72, 0.15)' : 'transparent',
                  color: currentView === 'OWNER' ? '#f43f5e' : '#a89f91',
                  border: currentView === 'OWNER' ? '1px solid rgba(225, 29, 72, 0.3)' : '1px solid transparent',
                  borderRadius: '7px',
                  padding: '0.4rem 0.75rem',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  position: 'relative',
                }}
              >
                <LayoutDashboard size={14} />
                Dashboard
                {unreadReportsCount > 0 && (
                  <span style={{
                    background: '#f43f5e',
                    color: '#fff',
                    borderRadius: '50%',
                    width: '8px',
                    height: '8px',
                    display: 'inline-block',
                  }} />
                )}
              </button>
            )}

            <button
              onClick={() => setCurrentView('FINDER')}
              style={{
                background: currentView === 'FINDER' ? 'rgba(245, 158, 11, 0.18)' : 'transparent',
                color: currentView === 'FINDER' ? '#fbbf24' : '#a89f91',
                border: currentView === 'FINDER' ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid transparent',
                borderRadius: '7px',
                padding: '0.4rem 0.75rem',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <Eye size={14} />
              Finder View
            </button>
          </div>

          <button
            onClick={openScannerModal}
            className="btn-secondary"
            title="Scan QR Code Tag"
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
          >
            <QrCode size={15} color="#e11d48" />
            <span>Scan QR</span>
          </button>

          <button
            onClick={() => {
              if (!currentUser) {
                openAuthModal();
              } else {
                openRegisterModal();
              }
            }}
            className="btn-primary"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
          >
            <PlusCircle size={16} />
            <span>Protect Item</span>
          </button>

          {/* USER AUTH PROFILE PILL / SIGN IN BUTTON */}
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{
                background: 'rgba(255, 248, 240, 0.05)',
                border: '1px solid rgba(244, 162, 97, 0.2)',
                padding: '0.4rem 0.75rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#fff8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}>
                <UserIcon size={14} color="#f43f5e" />
                <span>{currentUser.name}</span>
              </div>

              <button
                onClick={onLogout}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(244, 162, 97, 0.15)',
                  color: '#a89f91',
                  borderRadius: '8px',
                  padding: '0.45rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                title="Sign Out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={openAuthModal}
              className="btn-secondary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
            >
              <LogIn size={14} color="#f43f5e" />
              <span>Sign In</span>
            </button>
          )}

          <button
            onClick={onResetData}
            title="Reset to default hackathon demo state"
            style={{
              background: 'transparent',
              border: '1px solid rgba(244, 162, 97, 0.15)',
              color: '#786f63',
              borderRadius: '8px',
              padding: '0.45rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>
    </header>
  );
};
