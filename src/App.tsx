import { useState, useEffect } from 'react';
import type { BelongingItem, FoundReport, ItemStatus, User } from './types';
import { storage } from './services/storage';
import { Navbar } from './components/Navbar';
import { LandingPage } from './views/LandingPage';
import { OwnerDashboard } from './views/OwnerDashboard';
import { FinderView } from './views/FinderView';
import { RegisterItemModal } from './components/RegisterItemModal';
import { QRCodeModal } from './components/QRCodeModal';
import { QRScannerModal } from './components/QRScannerModal';
import { ChatDrawer } from './components/ChatDrawer';
import { AuthModal } from './components/AuthModal';
import { Bell, X } from 'lucide-react';

export function App() {
  const [currentView, setCurrentView] = useState<'LANDING' | 'OWNER' | 'FINDER'>('LANDING');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [items, setItems] = useState<BelongingItem[]>([]);
  const [reports, setReports] = useState<FoundReport[]>([]);

  // Modals state
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingActionAfterAuth, setPendingActionAfterAuth] = useState<'PROTECT' | 'DASHBOARD' | null>(null);
  const [selectedQRItem, setSelectedQRItem] = useState<BelongingItem | null>(null);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // Chat Drawer state
  const [activeChatReport, setActiveChatReport] = useState<FoundReport | null>(null);
  const [activeChatItem, setActiveChatItem] = useState<BelongingItem | null>(null);

  // Selected item for Finder view
  const [finderItem, setFinderItem] = useState<BelongingItem | null>(null);

  // Toast alert
  const [toastMessage, setToastMessage] = useState<{ title: string; subtitle?: string } | null>(null);

  const reloadData = () => {
    const user = storage.getCurrentUser();
    const loadedItems = storage.getItems();
    const loadedReports = storage.getReports();
    
    setCurrentUser(user);
    setItems(loadedItems);
    setReports(loadedReports);

    if (!finderItem && loadedItems.length > 0) {
      const lost = loadedItems.find(i => i.status === 'LOST');
      setFinderItem(lost || loadedItems[0]);
    }
  };

  useEffect(() => {
    reloadData();
    const unsubscribe = storage.subscribe(() => {
      reloadData();
    });

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/item/')) {
        const itemId = hash.replace('#/item/', '');
        const target = storage.getItemById(itemId);
        if (target) {
          setFinderItem(target);
          setCurrentView('FINDER');
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      unsubscribe();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleProtectItemClick = () => {
    const user = storage.getCurrentUser();
    if (!user) {
      setPendingActionAfterAuth('PROTECT');
      setIsAuthOpen(true);
    } else {
      setIsRegisterOpen(true);
    }
  };

  const handleDashboardClick = () => {
    const user = storage.getCurrentUser();
    if (!user) {
      setPendingActionAfterAuth('DASHBOARD');
      setIsAuthOpen(true);
    } else {
      setCurrentView('OWNER');
    }
  };

  const handleAuthSuccess = () => {
    const user = storage.getCurrentUser();
    showToast(`Welcome back, ${user ? user.name : 'Owner'}!`, 'Logged in securely. Accessing your items from any device.');
    
    if (pendingActionAfterAuth === 'PROTECT') {
      setIsRegisterOpen(true);
    } else if (pendingActionAfterAuth === 'DASHBOARD') {
      setCurrentView('OWNER');
    }
    setPendingActionAfterAuth(null);
  };

  const handleLogout = () => {
    storage.logout();
    setCurrentView('LANDING');
    showToast('Signed Out', 'You have been logged out of your session.');
  };

  const handleRegisterItem = (itemData: Omit<BelongingItem, 'id' | 'createdAt' | 'status'>) => {
    const newItem = storage.addItem(itemData);
    setSelectedQRItem(newItem);
    showToast(`Protected "${newItem.name}"`, `Digital QR tag ${newItem.id} generated.`);
  };

  const handleUpdateStatus = (itemId: string, newStatus: ItemStatus) => {
    const updated = storage.updateItemStatus(itemId, newStatus);
    if (updated) {
      if (newStatus === 'LOST') {
        showToast(`Alert Broadcast Active`, `"${updated.name}" is marked as LOST.`);
      } else if (newStatus === 'RECOVERED') {
        showToast(`🎉 Item Recovered!`, `"${updated.name}" is safe & reunited.`);
      }
    }
  };

  const handleDeleteItem = (itemId: string) => {
    storage.deleteItem(itemId);
    showToast('Item Deleted', 'Belonging removed from storage.');
  };

  const handleResetData = () => {
    storage.resetToDefaults();
    showToast('Data Reset', 'Reset state to default hackathon dataset.');
  };

  const handleOpenChat = (report: FoundReport, item: BelongingItem) => {
    setActiveChatReport(report);
    setActiveChatItem(item);
  };

  const handleSimulateFinderScan = (item: BelongingItem) => {
    setFinderItem(item);
    window.location.hash = `#/item/${item.id}`;
    setCurrentView('FINDER');
  };

  const handleReportSubmitted = (newReport: FoundReport) => {
    const matchedItem = items.find(i => i.id === newReport.itemId);
    if (matchedItem) {
      setActiveChatReport(newReport);
      setActiveChatItem(matchedItem);
      showToast(`🚨 Report Received!`, `Location submitted near "${newReport.locationName}".`);
    }
  };

  const showToast = (title: string, subtitle?: string) => {
    setToastMessage({ title, subtitle });
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  return (
    <div className="app-container">
      {/* Top Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={(view) => {
          if (view === 'OWNER') {
            handleDashboardClick();
          } else {
            if (view !== 'FINDER') window.location.hash = '';
            setCurrentView(view);
          }
        }}
        openRegisterModal={handleProtectItemClick}
        openScannerModal={() => setIsScannerOpen(true)}
        openAuthModal={() => setIsAuthOpen(true)}
        unreadReportsCount={reports.length}
        onResetData={handleResetData}
        items={items}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content View Switcher */}
      <main className="main-content">
        {currentView === 'LANDING' && (
          <LandingPage
            onProtectItem={handleProtectItemClick}
            onFoundItem={() => setIsScannerOpen(true)}
            onViewDashboard={handleDashboardClick}
          />
        )}

        {currentView === 'OWNER' && (
          <OwnerDashboard
            items={items}
            reports={reports}
            openRegisterModal={handleProtectItemClick}
            openQRModal={(item) => setSelectedQRItem(item)}
            onUpdateStatus={handleUpdateStatus}
            onOpenChat={handleOpenChat}
            onSimulateFinderView={handleSimulateFinderScan}
            onDeleteItem={handleDeleteItem}
          />
        )}

        {currentView === 'FINDER' && (
          finderItem ? (
            <FinderView
              item={finderItem}
              onReportSubmitted={handleReportSubmitted}
              onBackToDashboard={() => {
                window.location.hash = '';
                if (currentUser) {
                  setCurrentView('OWNER');
                } else {
                  setCurrentView('LANDING');
                }
              }}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#a89f91' }}>
              No item selected for scanning. Please select an item tag to view.
            </div>
          )
        )}
      </main>

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: '#1c1815',
          border: '1px solid var(--border-medium)',
          boxShadow: 'var(--shadow-elevated)',
          borderRadius: '14px',
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          zIndex: 200,
          color: '#fff8f0',
          maxWidth: '380px',
        }} className="animate-pop-in">
          <div style={{
            background: 'rgba(225, 29, 72, 0.15)',
            color: '#f43f5e',
            padding: '0.45rem',
            borderRadius: '8px',
          }}>
            <Bell size={18} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#fff8f0' }}>
              {toastMessage.title}
            </div>
            {toastMessage.subtitle && (
              <div style={{ fontSize: '0.78rem', color: '#a89f91', marginTop: '0.1rem' }}>
                {toastMessage.subtitle}
              </div>
            )}
          </div>
          <button
            onClick={() => setToastMessage(null)}
            style={{ background: 'transparent', border: 'none', color: '#786f63', cursor: 'pointer' }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* Register Item Modal */}
      <RegisterItemModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onRegister={handleRegisterItem}
      />

      {/* QR Code Tag Modal */}
      <QRCodeModal
        item={selectedQRItem}
        isOpen={!!selectedQRItem}
        onClose={() => setSelectedQRItem(null)}
        onSimulateFinderScan={(item) => {
          setSelectedQRItem(null);
          handleSimulateFinderScan(item);
        }}
      />

      {/* QR Scanner / Demo Simulator Modal */}
      <QRScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        items={items}
        onSelectScannedItem={(item) => {
          handleSimulateFinderScan(item);
        }}
      />

      {/* Live Chat Drawer */}
      <ChatDrawer
        isOpen={!!activeChatReport}
        onClose={() => {
          setActiveChatReport(null);
          setActiveChatItem(null);
        }}
        report={activeChatReport}
        item={activeChatItem}
        currentUserRole={currentView === 'FINDER' ? 'FINDER' : 'OWNER'}
      />
    </div>
  );
}

export default App;
