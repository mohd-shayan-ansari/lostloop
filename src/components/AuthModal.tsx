import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, ArrowRight, UserCheck } from 'lucide-react';
import { storage } from '../services/storage';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    storage.login(email.trim());
    setEmail('');
    setPassword('');
    onSuccess();
    onClose();
  };

  const handleDemoLogin = () => {
    storage.login('alex@lostloop.io');
    onSuccess();
    onClose();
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
      zIndex: 150,
      padding: '1rem',
    }}>
      <div className="saas-modal animate-pop-in" style={{
        borderRadius: '24px',
        width: '100%',
        maxWidth: '440px',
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
              <Lock size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff8f0' }}>
                {isSignUp ? 'Create Account' : 'Sign In to LostLoop'}
              </h2>
              <p style={{ fontSize: '0.78rem', color: '#a89f91' }}>
                Access your QR tags from any device anywhere.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#786f63', cursor: 'pointer', padding: '0.4rem' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} color="#786f63" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '0.75rem 0.85rem 0.75rem 2.4rem',
                  color: '#fff',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff8f0', display: 'block', marginBottom: '0.4rem' }}>
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '10px',
                padding: '0.75rem 0.85rem',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none',
              }}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', borderRadius: '12px' }}
          >
            <span>{isSignUp ? 'Create Account & Continue' : 'Sign In'}</span>
            <ArrowRight size={16} />
          </button>

          {/* Quick Demo Login Option */}
          <div style={{
            textAlign: 'center',
            borderTop: '1px solid rgba(244, 162, 97, 0.12)',
            paddingTop: '1rem',
            marginTop: '0.2rem',
          }}>
            <button
              type="button"
              onClick={handleDemoLogin}
              style={{
                background: 'rgba(225, 29, 72, 0.1)',
                border: '1px solid rgba(225, 29, 72, 0.3)',
                color: '#f43f5e',
                borderRadius: '10px',
                padding: '0.6rem 1rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
              }}
            >
              <UserCheck size={16} />
              <span>Instant Demo Login (Alex R.)</span>
            </button>
          </div>

          <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#a89f91' }}>
            {isSignUp ? 'Already have an account?' : "Don't have an account yet?"}{' '}
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              style={{ background: 'transparent', border: 'none', color: '#e11d48', cursor: 'pointer', fontWeight: 700 }}
            >
              {isSignUp ? 'Sign In' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
