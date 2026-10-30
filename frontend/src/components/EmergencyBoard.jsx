import { 
  AlertTriangle, 
  MapPin, 
  Phone, 
  Clock, 
  PlusCircle, 
  Share2
} from 'lucide-react';

export default function EmergencyBoard({ 
  requests, 
  onOpenCreateModal, 
  onDirectCall, 
  onShareRequest
}) {
  const getUrgencyBadge = (urgency) => {
    switch (urgency?.toUpperCase()) {
      case 'CRITICAL':
        return {
          bg: 'rgba(239, 68, 68, 0.15)',
          color: '#ef4444',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          text: 'CRITICAL • IMMEDIATE'
        };
      case 'URGENT':
        return {
          bg: 'rgba(245, 158, 11, 0.15)',
          color: '#f59e0b',
          border: '1px solid rgba(245, 158, 11, 0.4)',
          text: 'URGENT • NEXT 6 HOURS'
        };
      default:
        return {
          bg: 'rgba(59, 130, 246, 0.15)',
          color: '#3b82f6',
          border: '1px solid rgba(59, 130, 246, 0.4)',
          text: 'HIGH PRIORITY • TODAY'
        };
    }
  };

  const getTimeAgo = (dateStr) => {
    try {
      const diffMs = Date.now() - new Date(dateStr).getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      if (diffHours < 1) return 'Just now';
      if (diffHours === 1) return '1 hour ago';
      if (diffHours < 24) return `${diffHours} hours ago`;
      return `${Math.floor(diffHours / 24)} days ago`;
    } catch {
      return 'Recently';
    }
  };

  return (
    <section id="emergency" style={{
      maxWidth: '1280px',
      margin: '40px auto 0',
      padding: '0 20px'
    }}>
      {/* Section Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            color: '#ef4444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <AlertTriangle size={22} className="animate-heartbeat" />
          </div>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              Live Emergency Blood Requests
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>
              Urgent hospital cases seeking immediate compatible volunteer donors.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenCreateModal}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: 700,
            color: '#ffffff',
            backgroundColor: '#dc2626',
            boxShadow: '0 4px 12px rgba(220, 38, 38, 0.35)',
            border: 'none',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b91c1c'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dc2626'}
        >
          <PlusCircle size={16} />
          Broadcast Urgent Request
        </button>
      </div>

      {/* Emergency Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {requests.map((req) => {
          const badge = getUrgencyBadge(req.urgency);
          return (
            <div 
              key={req.id} 
              className="glass-card" 
              style={{
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                borderLeft: `4px solid ${badge.color}`,
                overflow: 'hidden'
              }}
            >
              <div>
                {/* Top Row: Urgency badge & Blood Group Badge */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '14px',
                  gap: '8px'
                }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '20px',
                    backgroundColor: badge.bg,
                    color: badge.color,
                    border: badge.border,
                    letterSpacing: '0.04em'
                  }}>
                    {badge.text}
                  </span>

                  {/* Blood Group Pill */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 12px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(225, 29, 72, 0.15)',
                    border: '1px solid rgba(225, 29, 72, 0.4)',
                    color: 'var(--primary)',
                    fontWeight: 800,
                    fontSize: '16px'
                  }}>
                    <span>{req.bloodGroup}</span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                      • {req.unitsNeeded} {req.unitsNeeded > 1 ? 'Units' : 'Unit'}
                    </span>
                  </div>
                </div>

                {/* Patient / Case Name */}
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '6px'
                }}>
                  {req.patientName}
                </h3>

                {/* Hospital & Location */}
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '6px',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  marginBottom: '8px'
                }}>
                  <MapPin size={15} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--primary)' }} />
                  <span>{req.hospital}, <strong>{req.city}</strong></span>
                </div>

                {/* Notes snippet */}
                {req.notes && (
                  <p style={{
                    fontSize: '13px',
                    color: 'var(--text-muted)',
                    backgroundColor: 'var(--bg-card-subtle)',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    marginBottom: '14px',
                    lineHeight: 1.4
                  }}>
                    "{req.notes}"
                  </p>
                )}
              </div>

              {/* Bottom Row: Contact Actions */}
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '12px',
                  marginBottom: '12px'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} />
                    Posted {getTimeAgo(req.createdAt)}
                  </span>
                  <span>Contact: <strong>{req.contactPerson}</strong></span>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={`tel:${req.phone}`}
                    onClick={() => onDirectCall(req.phone)}
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      padding: '10px',
                      borderRadius: '8px',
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
                    Call Hospital
                  </a>

                  <button
                    onClick={() => onShareRequest(req)}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title="Share this emergency request"
                  >
                    <Share2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
