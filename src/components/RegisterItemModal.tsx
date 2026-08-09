import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, ArrowRight, Sparkles, Lock, Car } from 'lucide-react';
import type { ItemCategory } from '../types';
import { getCategoryIcon } from './ItemCard';

interface RegisterItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (itemData: {
    name: string;
    category: ItemCategory;
    description: string;
    ownerName: string;
    ownerContactHidden: boolean;
    privacyInstructions: string;
    rewardText?: string;
    licensePlate?: string;
  }) => void;
}

const CATEGORIES: { id: ItemCategory; label: string }[] = [
  { id: 'vehicle', label: 'Car / Vehicle' },
  { id: 'bicycle', label: 'Bicycle / Scooter' },
  { id: 'backpack', label: 'Backpack / Bag' },
  { id: 'keys', label: 'Keys' },
  { id: 'wallet', label: 'Wallet / Purse' },
  { id: 'laptop', label: 'Laptop / Tablet' },
  { id: 'phone', label: 'Smartphone' },
  { id: 'luggage', label: 'Luggage / Suitcase' },
  { id: 'pet', label: 'Pet Tag' },
  { id: 'other', label: 'Other Item' },
];

export const RegisterItemModal: React.FC<RegisterItemModalProps> = ({
  isOpen,
  onClose,
  onRegister,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ItemCategory>('vehicle');
  const [description, setDescription] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [ownerName] = useState('Alex R.');
  const [privacyInstructions, setPrivacyInstructions] = useState('If my vehicle is blocking your way, please scan this QR code or send a message below so I can move it immediately!');
  const [rewardText, setRewardText] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCategorySelect = (selected: ItemCategory) => {
    setCategory(selected);
    if (selected === 'vehicle' || selected === 'bicycle') {
      setPrivacyInstructions('If my vehicle is blocking your way, please scan this QR code or send a message below so I can move it immediately!');
    } else {
      setPrivacyInstructions('If found, please leave at nearest customer service desk or send an instant message below!');
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onRegister({
      name: name.trim(),
      category,
      description: description.trim(),
      ownerName: ownerName.trim() || 'Anonymous Owner',
      ownerContactHidden: true,
      privacyInstructions: privacyInstructions.trim(),
      rewardText: rewardText.trim() || undefined,
      licensePlate: licensePlate.trim() || undefined,
    });

    setName('');
    setDescription('');
    setLicensePlate('');
    setRewardText('');
    setStep(1);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1rem',
    }}>
      <div className="saas-modal animate-pop-in" style={{
        borderRadius: '24px',
        width: '100%',
        maxWidth: '560px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '1.75rem',
      }}>
        {/* Onboarding Header Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              background: 'rgba(225, 29, 72, 0.15)',
              color: '#e11d48',
              padding: '0.5rem',
              borderRadius: '10px',
            }}>
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff8f0' }}>
                Protect Belonging or Vehicle
              </h2>
              <span style={{ fontSize: '0.78rem', color: '#a89f91' }}>
                {step === 1 ? 'Step 1 of 2: Vehicle & Item Details' : 'Step 2 of 2: Digital QR Identity & Alert Instructions'}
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

        {/* Step Indicator Bar */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <div style={{ flex: 1, height: '4px', background: '#e11d48', borderRadius: '2px' }} />
          <div style={{ flex: 1, height: '4px', background: step === 2 ? '#e11d48' : 'rgba(255,255,255,0.08)', borderRadius: '2px', transition: 'all 0.3s ease' }} />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {step === 1 ? (
            <>
              {/* Category Selector */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.5rem' }}>
                  Category
                </label>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                  gap: '0.5rem',
                }}>
                  {CATEGORIES.map(cat => {
                    const isSelected = category === cat.id;
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => handleCategorySelect(cat.id)}
                        style={{
                          background: isSelected ? 'rgba(225, 29, 72, 0.18)' : 'rgba(255, 248, 240, 0.03)',
                          border: isSelected ? '1px solid #e11d48' : '1px solid rgba(244, 162, 97, 0.12)',
                          color: isSelected ? '#f43f5e' : '#a89f91',
                          borderRadius: '10px',
                          padding: '0.55rem',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                        }}
                      >
                        {getCategoryIcon(cat.id, 16)}
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Item / Vehicle Name */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
                  {category === 'vehicle' ? 'Vehicle Model / Name' : 'Item Name'} <span style={{ color: '#f43f5e' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder={category === 'vehicle' ? 'e.g. Tesla Model 3 (Black) / Honda Civic' : 'e.g. North Face Matte Black Backpack'}
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    background: 'var(--bg-canvas)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '10px',
                    padding: '0.75rem',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
              </div>

              {/* License Plate (if Vehicle) */}
              {category === 'vehicle' && (
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
                    License Plate Number (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. DEV-9090 or ABC-1234"
                    value={licensePlate}
                    onChange={e => setLicensePlate(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '10px',
                      padding: '0.75rem',
                      color: '#fff',
                      fontSize: '0.85rem',
                      outline: 'none',
                      fontFamily: 'var(--font-mono)',
                    }}
                  />
                </div>
              )}

              {/* Description */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
                  Description / Features
                </label>
                <textarea
                  placeholder={category === 'vehicle' ? 'e.g. Black sedan, usually parked near Gate B or Tech Park.' : 'e.g. Black canvas, laptop sleeve inside, custom red keychain attached.'}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  rows={2}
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

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (name.trim()) setStep(2);
                  }}
                  className="btn-primary"
                >
                  <span>Next: QR & Parking Alerts</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Privacy / Parking Instructions */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
                  {category === 'vehicle' ? 'Windshield QR Message for Drivers/Passersby' : 'Finder Instructions (Privacy Safe)'}
                </label>
                <textarea
                  placeholder="Message shown when someone scans your QR code sticker..."
                  value={privacyInstructions}
                  onChange={e => setPrivacyInstructions(e.target.value)}
                  rows={3}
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

              {/* Reward Note */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
                  Recovery Reward Offer (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. $50 Reward / Free Coffee"
                  value={rewardText}
                  onChange={e => setRewardText(e.target.value)}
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

              {/* Vehicle Highlight Card */}
              {category === 'vehicle' && (
                <div style={{
                  background: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  borderRadius: '10px',
                  padding: '0.65rem 0.85rem',
                  fontSize: '0.78rem',
                  color: '#fbbf24',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}>
                  <Car size={18} color="#fbbf24" style={{ flexShrink: 0 }} />
                  <span>🚗 Paste this QR code on your windshield. Anyone stuck behind your car can alert you instantly without seeing your phone number!</span>
                </div>
              )}

              {/* Security Note */}
              <div style={{
                background: 'rgba(225, 29, 72, 0.08)',
                border: '1px solid rgba(225, 29, 72, 0.25)',
                borderRadius: '10px',
                padding: '0.65rem 0.85rem',
                fontSize: '0.78rem',
                color: '#f43f5e',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <Lock size={16} color="#f43f5e" style={{ flexShrink: 0 }} />
                <span>Your phone number and private contact details remain 100% hidden.</span>
              </div>

              {/* Submit Buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="btn-primary"
                >
                  <Sparkles size={16} />
                  Generate Vehicle QR Identity
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
