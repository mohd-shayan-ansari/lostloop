import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  QrCode, 
  Search, 
  CheckCircle2, 
  Car,
  BellRing
} from 'lucide-react';

interface LandingPageProps {
  onProtectItem: () => void;
  onFoundItem: () => void;
  onViewDashboard: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onProtectItem,
  onFoundItem,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem', paddingBottom: '3rem' }} className="animate-fade-in">
      
      {/* --- 1. HERO SECTION --- */}
      <section style={{
        textAlign: 'center',
        maxWidth: '920px',
        margin: '0 auto',
        paddingTop: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        {/* Badge Pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(225, 29, 72, 0.12)',
          border: '1px solid rgba(225, 29, 72, 0.3)',
          borderRadius: '9999px',
          padding: '0.35rem 0.9rem',
          fontSize: '0.82rem',
          fontWeight: 700,
          color: '#f43f5e',
          marginBottom: '1.75rem',
        }}>
          <ShieldCheck size={16} />
          <span>Belongings & Vehicle Parking Alerts Privacy Proxy</span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: 'clamp(2.4rem, 5vw, 4rem)',
          fontWeight: 800,
          lineHeight: '1.1',
          letterSpacing: '-0.03em',
          color: '#fff8f0',
          marginBottom: '1.25rem',
        }}>
          What if losing something — or blocking a driveway — didn't mean exposing your privacy?
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: '#a89f91',
          lineHeight: '1.6',
          maxWidth: '740px',
          margin: '0 auto 2.25rem auto',
          fontWeight: 400,
        }}>
          LostLoop gives your belongings and vehicles a digital identity. When an item is lost — or your parked vehicle is blocking someone — anyone can scan your QR code and message you anonymously without seeing your phone number.
        </p>

        {/* Action CTAs */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}>
          <button
            onClick={onProtectItem}
            className="btn-primary"
            style={{ padding: '0.85rem 1.8rem', fontSize: '1.05rem', borderRadius: '12px' }}
          >
            <ShieldCheck size={20} />
            <span>Protect Item or Vehicle</span>
          </button>

          <button
            onClick={onFoundItem}
            className="btn-secondary"
            style={{ padding: '0.85rem 1.6rem', fontSize: '1.05rem', borderRadius: '12px' }}
          >
            <Search size={18} />
            <span>Scan QR / Report Item</span>
          </button>
        </div>
      </section>

      {/* --- 2. VEHICLE PARKING BLOCKING FEATURE HIGHLIGHT BANNER --- */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', width: '100%' }}>
        <div className="saas-card" style={{
          padding: '2rem 2.25rem',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(28, 24, 21, 0.95) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Car size={20} color="#fbbf24" />
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#fbbf24', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                NEW FEATURE: VEHICLE PARKING ALERTS
              </span>
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff8f0', marginBottom: '0.5rem' }}>
              Stuck because a car is blocking your way?
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#dfd7cc', lineHeight: '1.5', marginBottom: '1rem' }}>
              Paste your LostLoop QR tag on your windshield or bumper. When your car is blocking a driveway or another vehicle, neighbors can scan and alert you instantly — keeping your phone number 100% private.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.82rem', color: '#fbbf24', fontWeight: 700 }}>
              <span>🚨 Instant 1-Click "Move Car" Alerts</span>
              <span>•</span>
              <span>🔒 Zero Phone Number Exposure</span>
            </div>
          </div>

          <button
            onClick={onProtectItem}
            className="btn-primary"
            style={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              padding: '0.75rem 1.4rem',
              borderRadius: '12px',
            }}
          >
            <Car size={18} />
            <span>Register Vehicle QR Tag</span>
          </button>
        </div>
      </section>

      {/* --- 3. INTERACTIVE DIAGRAM FLOW --- */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#e11d48', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            HOW LOSTLOOP WORKS
          </span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff8f0', marginTop: '0.35rem' }}>
            From physical item or vehicle to safe recovery
          </h2>
        </div>

        {/* Interactive Step Diagram Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          position: 'relative',
        }}>
          {[
            { step: '01', icon: <Car size={22} color="#fbbf24" />, label: 'ITEM / VEHICLE', desc: 'Car, bike, backpack, keys, luggage' },
            { step: '02', icon: <QrCode size={22} color="#e07a5f" />, label: 'QR CODE', desc: 'Attach tag or windshield sticker' },
            { step: '03', icon: <Search size={22} color="#f43f5e" />, label: 'LOST / BLOCKED', desc: 'Item lost or vehicle blocking way' },
            { step: '04', icon: <BellRing size={22} color="#f59e0b" />, label: 'SCANNED', desc: 'Finder/driver scans QR code' },
            { step: '05', icon: <CheckCircle2 size={22} color="#10b981" />, label: 'RESOLVED', desc: 'Anonymous instant alert & chat' },
          ].map(item => (
            <div
              key={item.label}
              className="saas-card"
              style={{
                padding: '1.35rem 1rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              <div style={{
                background: 'rgba(255, 248, 240, 0.04)',
                border: '1px solid rgba(244, 162, 97, 0.12)',
                borderRadius: '12px',
                padding: '0.65rem',
                marginBottom: '0.85rem',
              }}>
                {item.icon}
              </div>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#786f63', letterSpacing: '0.05em' }}>
                STEP {item.step}
              </span>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#fff8f0', margin: '0.2rem 0 0.35rem 0' }}>
                {item.label}
              </h3>
              <p style={{ fontSize: '0.78rem', color: '#a89f91', lineHeight: '1.4' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- 4. FOUR STEP DETAILED EXPLANATION --- */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff8f0' }}>
            Four simple steps to peace of mind
          </h2>
          <p style={{ fontSize: '1rem', color: '#a89f91', marginTop: '0.5rem' }}>
            Designed for real life, built for total privacy.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}>
          {[
            {
              num: '1',
              title: 'Register item or vehicle',
              desc: 'Create a digital identity for your car, motorcycle, backpack, or keys in seconds.',
            },
            {
              num: '2',
              title: 'Attach your LostLoop QR',
              desc: 'Paste a windshield sticker on your vehicle or attach durable QR tags to belongings.',
            },
            {
              num: '3',
              title: 'Someone scans it',
              desc: 'If an item is lost or your car is blocking someone, they scan your QR with any phone.',
            },
            {
              num: '4',
              title: 'Instant alert & chat',
              desc: 'Receive urgent notifications and coordinate move/recovery anonymously.',
            },
          ].map(card => (
            <div key={card.num} className="saas-card" style={{ padding: '1.5rem' }}>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: 800,
                color: '#e11d48',
                marginBottom: '0.75rem',
                fontFamily: 'var(--font-mono)',
              }}>
                0{card.num}.
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff8f0', marginBottom: '0.4rem' }}>
                {card.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#a89f91', lineHeight: '1.5' }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- 5. STRONG PRIVACY SECTION --- */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', width: '100%' }}>
        <div className="saas-card" style={{
          padding: '2.5rem',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(28, 24, 21, 0.95) 0%, rgba(20, 17, 15, 0.95) 100%)',
          borderLeft: '6px solid #e11d48',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '2rem',
        }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Lock size={20} color="#e11d48" />
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#e11d48', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                PRIVACY GUARANTEE
              </span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff8f0', marginBottom: '0.75rem' }}>
              Your number stays yours.
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#dfd7cc', lineHeight: '1.6', marginBottom: '1.25rem' }}>
              Traditional windshield phone numbers expose your personal contact info to anyone passing by. LostLoop acts as an encrypted privacy proxy — allowing stuck drivers to alert you instantly without seeing your personal phone number.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.85rem', color: '#a89f91' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={16} color="#10b981" />
                <span>Zero phone number leaks</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={16} color="#10b981" />
                <span>No app install for finders/drivers</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={16} color="#10b981" />
                <span>End-to-end masked messaging</span>
              </div>
            </div>
          </div>

          <div style={{
            background: 'rgba(225, 29, 72, 0.08)',
            border: '1px solid rgba(225, 29, 72, 0.25)',
            borderRadius: '20px',
            padding: '1.75rem',
            maxWidth: '340px',
            width: '100%',
            textAlign: 'center',
          }}>
            <Lock size={42} color="#e11d48" style={{ marginBottom: '0.75rem' }} />
            <div style={{ fontSize: '1rem', fontWeight: 800, color: '#fff8f0', marginBottom: '0.35rem' }}>
              Privacy Proxy Protocol
            </div>
            <p style={{ fontSize: '0.78rem', color: '#a89f91', lineHeight: '1.4' }}>
              Finders scan QR → Message LostLoop Relay → Relayed to Owner Dashboard anonymously.
            </p>
          </div>
        </div>
      </section>

      {/* --- 6. FINAL CTA --- */}
      <section style={{
        textAlign: 'center',
        maxWidth: '720px',
        margin: '0 auto',
        padding: '2rem 0',
      }}>
        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#fff8f0', marginBottom: '0.75rem' }}>
          Protect your vehicle & belongings today.
        </h2>
        <p style={{ fontSize: '1rem', color: '#a89f91', marginBottom: '2rem' }}>
          Generate your custom windshield sticker or item QR tag in seconds.
        </p>

        <button
          onClick={onProtectItem}
          className="btn-primary"
          style={{ padding: '0.9rem 2rem', fontSize: '1.1rem', borderRadius: '12px' }}
        >
          <ShieldCheck size={22} />
          <span>Protect Item or Vehicle Now</span>
        </button>
      </section>

    </div>
  );
};
