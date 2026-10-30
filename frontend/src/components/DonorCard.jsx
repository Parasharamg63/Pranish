import { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Calendar, 
  Check, 
  Copy, 
  Trash2, 
  MessageCircle, 
  Power
} from 'lucide-react';
import { BLOOD_COMPATIBILITY } from '../data/bloodData';

export default function DonorCard({ 
  donor, 
  onCopyPhone, 
  onToggleAvailability, 
  onDelete 
}) {
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const compatInfo = BLOOD_COMPATIBILITY[donor.bloodGroup];

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(donor.phone);
    setCopied(true);
    onCopyPhone(donor.phone);
    setTimeout(() => setCopied(false), 2000);
  };

  const cleanPhone = donor.phone.replace(/[^0-9+]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Hello ${donor.name}, I found your contact on the LifeDrop Blood Donation Network. We are looking for a ${donor.bloodGroup} voluntary donor. Could you please let us know if you are currently available? Thank you so much.`
  )}`;

  // Format donation date if present
  const formatDonationDate = (dateStr) => {
    if (!dateStr) return null;
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return null;
    }
  };

  const lastDateFormatted = formatDonationDate(donor.lastDonationDate);

  return (
    <div className="glass-card" style={{
      padding: '22px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      borderRadius: '16px',
      overflow: 'hidden',
      borderTop: `4px solid ${donor.isAvailable ? 'var(--primary)' : 'var(--text-muted)'}`
    }}>
      <div>
        {/* Top Header: Blood Badge & Availability Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: '14px',
          gap: '12px'
        }}>
          {/* Blood Group Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #e11d48, #9f1239)',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(225, 29, 72, 0.4)',
              flexShrink: 0
            }}>
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '18px',
                fontWeight: 800,
                lineHeight: 1
              }}>
                {donor.bloodGroup}
              </span>
              <span style={{ fontSize: '9px', fontWeight: 700, opacity: 0.9, marginTop: '2px' }}>
                BLOOD
              </span>
            </div>

            <div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 1.2,
                margin: 0
              }}>
                {donor.name}
              </h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text-muted)',
                marginTop: '4px'
              }}>
                <span>{donor.age} yrs</span>
                <span>•</span>
                <span>{donor.gender || 'Donor'}</span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 700,
            backgroundColor: donor.isAvailable ? 'var(--success-bg)' : 'var(--bg-card-subtle)',
            color: donor.isAvailable ? 'var(--success)' : 'var(--text-muted)',
            border: `1px solid ${donor.isAvailable ? 'rgba(16, 185, 129, 0.3)' : 'var(--border-subtle)'}`,
            flexShrink: 0
          }}>
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: donor.isAvailable ? 'var(--success)' : 'var(--text-muted)'
            }} />
            {donor.isAvailable ? 'Available Now' : 'Resting'}
          </div>
        </div>

        {/* Universal Donor / Recipient Tag */}
        {compatInfo?.badge && (
          <div style={{
            marginBottom: '12px',
            display: 'inline-block',
            fontSize: '11px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '6px',
            backgroundColor: donor.bloodGroup === 'O-' ? 'rgba(225, 29, 72, 0.15)' : 'rgba(16, 185, 129, 0.15)',
            color: donor.bloodGroup === 'O-' ? 'var(--primary)' : 'var(--success)',
            border: `1px solid ${donor.bloodGroup === 'O-' ? 'rgba(225, 29, 72, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
          }}>
            ★ {compatInfo.badge}
          </div>
        )}

        {/* Location & Details List */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          fontSize: '13px',
          color: 'var(--text-secondary)',
          marginBottom: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={15} style={{ color: 'var(--primary)', flexShrink: 0 }} />
            <span>Based in <strong>{donor.city}</strong></span>
          </div>

          {lastDateFormatted && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
              <Calendar size={14} style={{ flexShrink: 0 }} />
              <span>Last donated: {lastDateFormatted}</span>
            </div>
          )}

          {donor.notes && (
            <p style={{
              fontSize: '12px',
              lineHeight: 1.4,
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-card-subtle)',
              padding: '8px 12px',
              borderRadius: '8px',
              margin: '4px 0 0',
              fontStyle: 'italic'
            }}>
              "{donor.notes}"
            </p>
          )}
        </div>
      </div>

      {/* Bottom Section: Action Buttons */}
      <div>
        {/* Contact Strip */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          marginBottom: '10px'
        }}>
          {/* Call button */}
          <a
            href={`tel:${donor.phone}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '10px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 700,
              color: '#ffffff',
              backgroundColor: 'var(--primary)',
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(225, 29, 72, 0.3)',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
          >
            <Phone size={14} />
            Direct Call
          </a>

          {/* WhatsApp button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '10px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 700,
              color: '#ffffff',
              backgroundColor: '#059669',
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(5, 150, 105, 0.3)',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#047857'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#059669'}
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>
        </div>

        {/* Secondary controls row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '10px',
          gap: '6px'
        }}>
          {/* Copy phone number */}
          <button
            onClick={handleCopy}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              fontWeight: 600,
              color: copied ? 'var(--success)' : 'var(--text-muted)',
              padding: '4px 6px',
              borderRadius: '6px'
            }}
            title="Copy phone number"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied!' : donor.phone}</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {/* Toggle availability */}
            <button
              onClick={() => onToggleAvailability(donor._id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                backgroundColor: 'var(--bg-card-subtle)',
                color: donor.isAvailable ? 'var(--text-secondary)' : 'var(--success)',
                border: '1px solid var(--border-subtle)'
              }}
              title={donor.isAvailable ? 'Mark as Resting / Cooldown' : 'Mark as Available Now'}
            >
              <Power size={12} />
              <span>{donor.isAvailable ? 'Set Resting' : 'Set Ready'}</span>
            </button>

            {/* Delete button */}
            {confirmDelete ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button
                  onClick={() => onDelete(donor._id)}
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#ffffff',
                    backgroundColor: 'var(--danger)',
                    padding: '3px 8px',
                    borderRadius: '6px'
                  }}
                >
                  Confirm
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    padding: '3px 6px'
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmDelete(true)}
                style={{
                  color: 'var(--text-muted)',
                  padding: '4px 6px',
                  borderRadius: '6px'
                }}
                title="Remove registration"
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
