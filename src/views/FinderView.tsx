import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Gift, 
  Navigation, 
  Lock,
  ArrowLeft,
  Heart,
  Car,
  AlertOctagon,
  BellRing
} from 'lucide-react';
import type { BelongingItem, FoundReport } from '../types';
import { storage } from '../services/storage';
import { getCategoryIcon } from '../components/ItemCard';

interface FinderViewProps {
  item: BelongingItem;
  onReportSubmitted: (report: FoundReport) => void;
  onBackToDashboard?: () => void;
}

export const FinderView: React.FC<FinderViewProps> = ({
  item,
  onReportSubmitted,
  onBackToDashboard,
}) => {
  const isVehicle = item.category === 'vehicle' || item.category === 'bicycle';

  const [locationName, setLocationName] = useState(isVehicle ? 'Parked Vehicle Location' : '');
  const [message, setMessage] = useState('');
  const [finderAlias, setFinderAlias] = useState(isVehicle ? 'Stuck Driver / Neighbor' : 'Kind Samaritan');
  const [isUrgentBlocking, setIsUrgentBlocking] = useState(isVehicle);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [coords, setCoords] = useState<{ lat?: number; lng?: number }>({});
  const [submittedReport, setSubmittedReport] = useState<FoundReport | null>(null);

  const isLost = item.status === 'LOST';

  const handleFetchGps = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationName(`GPS Pin: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
        setGpsLoading(false);
      },
      () => {
        setGpsLoading(false);
        alert("Unable to retrieve GPS location. Please type manually.");
      }
    );
  };

  const handleQuickBlockingPreset = (presetMsg: string) => {
    setMessage(presetMsg);
    setIsUrgentBlocking(true);
    if (!locationName) {
      setLocationName('Parked Spot / Gate Area');
    }
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationName.trim() || !message.trim()) return;

    const report = storage.addReport({
      itemId: item.id,
      locationName: locationName.trim(),
      latitude: coords.lat,
      longitude: coords.lng,
      message: message.trim(),
      finderAlias: finderAlias.trim() || (isVehicle ? 'Stuck Driver' : 'Kind Samaritan'),
      isUrgentBlocking,
    });

    setSubmittedReport(report);
    onReportSubmitted(report);
  };

  return (
    <div style={{ maxWidth: '580px', margin: '0 auto', padding: '0.5rem 0.5rem 4rem 0.5rem' }} className="animate-fade-in">
      
      {/* Return button */}
      {onBackToDashboard && (
        <button
          onClick={onBackToDashboard}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#a89f91',
            fontSize: '0.82rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            cursor: 'pointer',
            marginBottom: '1rem',
          }}
        >
          <ArrowLeft size={16} />
          Return to Dashboard
        </button>
      )}

      {/* Public Header Badge Card */}
      <div className="saas-card" style={{
        padding: '1.75rem',
        marginBottom: '1.5rem',
        borderRadius: '20px',
        borderTop: `4px solid ${isVehicle ? '#f59e0b' : '#e11d48'}`,
      }}>
        {/* Main Trust Headline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          {isVehicle ? <Car size={18} color="#fbbf24" /> : <Heart size={18} color="#e11d48" />}
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: isVehicle ? '#fbbf24' : '#e11d48', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            {isVehicle ? 'VEHICLE PARKING & ALERTS PROXY' : 'LOSTLOOP PRIVACY PROXY'}
          </span>
        </div>

        <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#fff', marginBottom: '0.4rem', lineHeight: '1.3' }}>
          {isVehicle 
            ? 'Stuck or blocked by this vehicle? Send an instant alert.'
            : 'You found something that matters to someone.'}
        </h1>

        <p style={{ fontSize: '0.88rem', color: '#a89f91', marginBottom: '1.25rem' }}>
          {isVehicle 
            ? 'Scan to notify the vehicle owner instantly to move their car — without revealing any phone numbers.'
            : 'This item has a digital identity tag. You can safely report its location below.'}
        </p>

        {/* Item / Vehicle Summary Card */}
        <div style={{
          background: 'rgba(255, 248, 240, 0.03)',
          border: '1px solid rgba(244, 162, 97, 0.12)',
          borderRadius: '14px',
          padding: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              background: isVehicle ? 'rgba(245, 158, 11, 0.15)' : 'rgba(225, 29, 72, 0.15)',
              color: isVehicle ? '#fbbf24' : '#e11d48',
              padding: '0.65rem',
              borderRadius: '12px',
            }}>
              {getCategoryIcon(item.category, 24)}
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff' }}>
                {item.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#786f63', fontFamily: 'var(--font-mono)' }}>
                Tag ID: {item.id} {item.licensePlate ? `• Plate: ${item.licensePlate}` : ''}
              </div>
            </div>
          </div>

          <span className={`badge-status ${item.status.toLowerCase()}`}>
            {isLost ? 'MARKED LOST' : item.status}
          </span>
        </div>

        {/* Reward Banner */}
        {item.rewardText && (
          <div style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            color: '#fbbf24',
            padding: '0.75rem 1rem',
            borderRadius: '12px',
            fontSize: '0.88rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1.25rem',
          }}>
            <Gift size={18} />
            <span>Owner Reward Offer: {item.rewardText}</span>
          </div>
        )}

        {/* Owner Instructions */}
        <div style={{
          background: isVehicle ? 'rgba(245, 158, 11, 0.08)' : 'rgba(225, 29, 72, 0.08)',
          borderLeft: `4px solid ${isVehicle ? '#f59e0b' : '#e11d48'}`,
          padding: '0.85rem 1rem',
          borderRadius: '0 12px 12px 0',
        }}>
          <div style={{ fontSize: '0.75rem', color: isVehicle ? '#fbbf24' : '#f43f5e', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.2rem' }}>
            Owner's Note:
          </div>
          <p style={{ fontSize: '0.88rem', color: '#fff8f0', fontWeight: 500 }}>
            "{item.privacyInstructions}"
          </p>
        </div>
      </div>

      {/* --- QUICK VEHICLE BLOCKING PRESET CHIPS --- */}
      {isVehicle && !submittedReport && (
        <div className="saas-card" style={{ padding: '1.25rem', marginBottom: '1.5rem', border: '1px solid rgba(245, 158, 11, 0.3)', background: 'rgba(245, 158, 11, 0.04)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <AlertOctagon size={18} color="#f43f5e" />
            <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#fff' }}>
              Is this vehicle blocking your way? 1-Click Quick Alert:
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              "🚗 Your vehicle is blocking my driveway / parking spot! Please move it.",
              "⚠️ Please move your car so I can pull out of my parking spot.",
              "💡 Alert: Vehicle headlights left ON or window open!",
              "🚨 Security notice: Vehicle parked illegally blocking traffic."
            ].map(preset => (
              <button
                key={preset}
                type="button"
                onClick={() => handleQuickBlockingPreset(preset)}
                style={{
                  background: 'rgba(20, 17, 15, 0.8)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                  color: '#fbbf24',
                  borderRadius: '8px',
                  padding: '0.6rem 0.85rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <BellRing size={14} color="#f43f5e" style={{ flexShrink: 0 }} />
                <span>{preset}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* --- SUCCESS STATE OR REPORT FORM --- */}
      {submittedReport ? (
        <div className="saas-card animate-pop-in" style={{
          padding: '2.25rem 1.5rem',
          textAlign: 'center',
          border: `1px solid ${submittedReport.isUrgentBlocking ? 'rgba(244, 63, 94, 0.5)' : 'rgba(16, 185, 129, 0.35)'}`,
          background: submittedReport.isUrgentBlocking ? 'rgba(244, 63, 94, 0.08)' : 'rgba(16, 185, 129, 0.05)',
        }}>
          <div style={{
            background: submittedReport.isUrgentBlocking ? '#f43f5e' : '#10b981',
            color: '#fff',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem auto',
            boxShadow: `0 0 25px ${submittedReport.isUrgentBlocking ? 'rgba(244, 63, 94, 0.4)' : 'rgba(16, 185, 129, 0.4)'}`,
          }}>
            {submittedReport.isUrgentBlocking ? <AlertOctagon size={32} /> : <CheckCircle2 size={32} />}
          </div>

          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
            {submittedReport.isUrgentBlocking 
              ? '🚨 Urgent Parking Alert Sent to Owner!' 
              : "Thank you! You've just helped someone get their belongings back."}
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#a89f91', marginBottom: '1.5rem', lineHeight: '1.5' }}>
            {submittedReport.isUrgentBlocking
              ? 'LostLoop has sent an urgent alert to the vehicle owner. You can chat anonymously below.'
              : 'LostLoop has privately notified the owner. You can chat anonymously below to coordinate recovery.'}
          </p>

          <div style={{
            background: 'rgba(20, 17, 15, 0.8)',
            border: '1px solid rgba(244, 162, 97, 0.12)',
            borderRadius: '12px',
            padding: '1rem',
            textAlign: 'left',
            fontSize: '0.85rem',
          }}>
            <div style={{ fontWeight: 700, color: submittedReport.isUrgentBlocking ? '#f43f5e' : '#e11d48', marginBottom: '0.35rem' }}>
              Alert Details:
            </div>
            <div style={{ color: '#fff8f0' }}>📍 Location: {submittedReport.locationName}</div>
            <div style={{ color: '#fff8f0' }}>💬 Note: "{submittedReport.message}"</div>
          </div>
        </div>
      ) : (
        <div className="saas-card" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
            <div style={{
              background: isVehicle ? 'rgba(245, 158, 11, 0.15)' : 'rgba(225, 29, 72, 0.15)',
              color: isVehicle ? '#fbbf24' : '#e11d48',
              padding: '0.5rem',
              borderRadius: '10px',
            }}>
              <MessageSquare size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                {isVehicle ? 'Send Parking / Blocking Alert' : "Let's get this item home."}
              </h2>
              <p style={{ fontSize: '0.78rem', color: '#a89f91' }}>
                No account or sign up required.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmitReport} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {/* Location Input with GPS Quick Button */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0' }}>
                  {isVehicle ? 'Where is the vehicle parked?' : 'Where did you find it?'} <span style={{ color: '#f43f5e' }}>*</span>
                </label>
                <button
                  type="button"
                  onClick={handleFetchGps}
                  style={{
                    background: 'rgba(225, 29, 72, 0.12)',
                    color: '#f43f5e',
                    border: '1px solid rgba(225, 29, 72, 0.3)',
                    borderRadius: '6px',
                    padding: '0.25rem 0.55rem',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  <Navigation size={12} />
                  {gpsLoading ? 'Detecting GPS...' : 'Use My Location'}
                </button>
              </div>

              <input
                type="text"
                placeholder={isVehicle ? "e.g. Parked in driveway of House #42 / Gate B" : "e.g. Innovation Hub 2nd Floor Lounge near coffee counter"}
                value={locationName}
                onChange={e => setLocationName(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '0.75rem',
                  color: '#fff',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
            </div>

            {/* Message to Owner */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
                Message for Vehicle Owner <span style={{ color: '#f43f5e' }}>*</span>
              </label>
              <textarea
                placeholder={isVehicle ? "e.g. Hey, your car is blocking my driveway! Please move it so I can leave for work..." : "Describe where the item is sitting or how they can pick it up..."}
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={3}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '0.75rem',
                  color: '#fff',
                  fontSize: '0.85rem',
                  outline: 'none',
                  resize: 'none',
                }}
              />
            </div>

            {/* Finder Alias */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
                Your Name / Alias (Optional)
              </label>
              <input
                type="text"
                placeholder={isVehicle ? "e.g. Stuck Driver / Neighbor in Apt 4B" : "e.g. Kind Samaritan / Sam from 2nd floor"}
                value={finderAlias}
                onChange={e => setFinderAlias(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '0.75rem',
                  color: '#fff',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
            </div>

            {/* Privacy Guarantee Card */}
            <div style={{
              background: 'rgba(225, 29, 72, 0.08)',
              border: '1px solid rgba(225, 29, 72, 0.25)',
              borderRadius: '10px',
              padding: '0.75rem 0.85rem',
              fontSize: '0.78rem',
              color: '#f43f5e',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <Lock size={16} color="#f43f5e" style={{ flexShrink: 0 }} />
              <span>🔒 Both owner and driver phone numbers stay 100% private.</span>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '0.85rem',
                fontSize: '1rem',
                borderRadius: '12px',
                marginTop: '0.5rem',
                background: isUrgentBlocking ? 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)' : undefined,
                boxShadow: isUrgentBlocking ? '0 4px 14px rgba(244, 63, 94, 0.35)' : undefined,
              }}
            >
              <Send size={18} />
              <span>{isVehicle ? 'SEND VEHICLE BLOCKING ALERT' : 'I FOUND THIS ITEM'}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
