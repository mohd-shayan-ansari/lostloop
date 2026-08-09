import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Lock, ShieldCheck, MapPin } from 'lucide-react';
import type { BelongingItem, FoundReport, ChatMessage } from '../types';
import { storage } from '../services/storage';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  report: FoundReport | null;
  item: BelongingItem | null;
  currentUserRole: 'OWNER' | 'FINDER';
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  isOpen,
  onClose,
  report,
  item,
  currentUserRole,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessageText, setNewMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const reloadMessages = () => {
    if (report) {
      setMessages(storage.getMessages(report.id));
    }
  };

  useEffect(() => {
    if (!isOpen || !report) return;

    reloadMessages();
    const unsubscribe = storage.subscribe(() => {
      reloadMessages();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      unsubscribe();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, report]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen || !report || !item) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;

    const alias = currentUserRole === 'OWNER' ? `${item.ownerName} (Owner)` : report.finderAlias;

    storage.addMessage({
      reportId: report.id,
      itemId: item.id,
      sender: currentUserRole,
      senderAlias: alias,
      text: newMessageText.trim(),
    });

    setNewMessageText('');
  };

  const handleQuickChipClick = (text: string) => {
    setNewMessageText(text);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      justifyContent: 'flex-end',
      zIndex: 120,
    }}>
      <div className="animate-pop-in" style={{
        width: '100%',
        maxWidth: '480px',
        height: '100%',
        background: '#14110f',
        borderLeft: '1px solid rgba(225, 29, 72, 0.25)',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.8)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Chat Drawer Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          background: 'linear-gradient(180deg, #1c1815 0%, #14110f 100%)',
          borderBottom: '1px solid rgba(244, 162, 97, 0.12)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={18} color="#e11d48" />
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#fff8f0' }}>
                LostLoop Anonymous Chat
              </span>
            </div>

            <button
              onClick={onClose}
              style={{ background: 'transparent', border: 'none', color: '#786f63', cursor: 'pointer', padding: '0.2rem' }}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ fontSize: '1rem', fontWeight: 800, color: '#fff' }}>
            Item: {item.name}
          </div>

          <div style={{ fontSize: '0.78rem', color: '#f4a261', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
            <MapPin size={13} color="#f4a261" />
            <span>Found at: {report.locationName}</span>
          </div>

          {/* Masked Privacy Guarantee Banner */}
          <div style={{
            marginTop: '0.75rem',
            background: 'rgba(225, 29, 72, 0.08)',
            border: '1px solid rgba(225, 29, 72, 0.25)',
            borderRadius: '8px',
            padding: '0.45rem 0.65rem',
            fontSize: '0.75rem',
            color: '#f43f5e',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}>
            <Lock size={13} color="#f43f5e" style={{ flexShrink: 0 }} />
            <span>🔒 Communicating via Encrypted Proxy Relay. Contact numbers hidden.</span>
          </div>
        </div>

        {/* Chat Feed */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}>
          {/* Initial Report Card */}
          <div style={{
            background: 'rgba(255, 248, 240, 0.03)',
            border: '1px solid rgba(244, 162, 97, 0.15)',
            borderRadius: '12px',
            padding: '0.85rem 1rem',
            fontSize: '0.85rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 800, color: '#e07a5f' }}>
                {report.finderAlias} (Initial Report)
              </span>
              <span style={{ fontSize: '0.7rem', color: '#786f63' }}>
                {new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <p style={{ color: '#fff8f0', lineHeight: '1.4', fontStyle: 'italic' }}>
              "{report.message}"
            </p>
          </div>

          {/* Messages Stream */}
          {messages.map(msg => {
            const isMe = msg.sender === currentUserRole;
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isMe ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                }}
              >
                <div style={{
                  fontSize: '0.7rem',
                  color: isMe ? '#f43f5e' : '#a89f91',
                  marginBottom: '0.2rem',
                  textAlign: isMe ? 'right' : 'left',
                  fontWeight: 600,
                }}>
                  {msg.senderAlias}
                </div>

                <div style={{
                  background: isMe 
                    ? 'linear-gradient(135deg, #e11d48 0%, #be123c 100%)' 
                    : 'rgba(255, 248, 240, 0.06)',
                  color: '#ffffff',
                  border: isMe ? 'none' : '1px solid rgba(244, 162, 97, 0.15)',
                  padding: '0.65rem 0.95rem',
                  borderRadius: isMe ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                  fontSize: '0.88rem',
                  lineHeight: '1.45',
                  boxShadow: isMe ? '0 2px 10px rgba(225, 29, 72, 0.3)' : 'none',
                }}>
                  {msg.text}
                </div>

                <div style={{
                  fontSize: '0.65rem',
                  color: '#786f63',
                  marginTop: '0.2rem',
                  textAlign: isMe ? 'right' : 'left',
                }}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Response Preset Chips */}
        <div style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            "I'll wait here 15 mins",
            "Left with security desk",
            "Heading down now!",
            "Thank you so much!"
          ].map(chip => (
            <button
              key={chip}
              onClick={() => handleQuickChipClick(chip)}
              style={{
                background: 'rgba(255, 248, 240, 0.04)',
                border: '1px solid rgba(244, 162, 97, 0.15)',
                color: '#a89f91',
                borderRadius: '6px',
                padding: '0.25rem 0.55rem',
                fontSize: '0.72rem',
                cursor: 'pointer',
              }}
            >
              + {chip}
            </button>
          ))}
        </div>

        {/* Chat Input Form */}
        <form onSubmit={handleSendMessage} style={{
          padding: '1rem 1.25rem',
          borderTop: '1px solid rgba(244, 162, 97, 0.12)',
          background: '#1c1815',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          <input
            type="text"
            placeholder={`Message anonymously as ${currentUserRole === 'OWNER' ? 'Owner' : 'Finder'}...`}
            value={newMessageText}
            onChange={e => setNewMessageText(e.target.value)}
            style={{
              flex: 1,
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '10px',
              padding: '0.7rem 0.85rem',
              color: '#fff',
              fontSize: '0.88rem',
              outline: 'none',
            }}
          />

          <button
            type="submit"
            className="btn-primary"
            style={{ padding: '0.7rem', borderRadius: '10px' }}
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
