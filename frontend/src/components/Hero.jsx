import { 
  Search, 
  UserPlus, 
  Clock, 
  ShieldCheck, 
  Users, 
  Droplets
} from 'lucide-react';

export default function Hero({ 
  stats, 
  onFindDonorsClick, 
  onRegisterClick, 
  onEmergencyClick 
}) {
  const total = stats?.totalDonors || 8;
  const available = stats?.availableDonors || 7;

  return (
    <section className="hero-section" style={{
      padding: '48px 20px 32px',
      maxWidth: '1280px',
      margin: '0 auto',
      position: 'relative'
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '20px',
        maxWidth: '860px',
        margin: '0 auto'
      }}>
        {/* Urgent Alert Banner Pill */}
        <div 
          onClick={onEmergencyClick}
          style={{
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '30px',
            backgroundColor: 'var(--primary-light)',
            border: '1px solid rgba(225, 29, 72, 0.3)',
            color: 'var(--primary)',
            fontSize: '13px',
            fontWeight: 700,
            boxShadow: 'var(--shadow-sm)',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            display: 'inline-block'
          }} className="animate-heartbeat" />
          <span>Need Blood Urgently? Click Here to View Live Hospital Requests</span>
          <span style={{ fontSize: '11px', textDecoration: 'underline' }}>View Board &rarr;</span>
        </div>

        {/* Main Title */}
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800,
          lineHeight: 1.15,
          color: 'var(--text-primary)',
          letterSpacing: '-0.03em',
          margin: 0
        }}>
          Every Drop Tells a Story. <br />
          <span style={{
            background: 'linear-gradient(135deg, #e11d48 0%, #be123c 60%, #fb7185 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block'
          }}>
            Save a Life Today.
          </span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(16px, 2vw, 19px)',
          color: 'var(--text-secondary)',
          maxWidth: '700px',
          lineHeight: 1.6,
          margin: 0
        }}>
          A decentralized voluntary blood donation & emergency coordination network. 
          Connect directly with verified donors near you or register to become someone's hero.
        </p>

        {/* Hero Actions */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '14px',
          justifyContent: 'center',
          marginTop: '8px'
        }}>
          <button
            onClick={onFindDonorsClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 700,
              color: '#ffffff',
              background: 'linear-gradient(135deg, #e11d48, #be123c)',
              boxShadow: '0 8px 20px rgba(225, 29, 72, 0.4)',
              border: 'none',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 26px rgba(225, 29, 72, 0.55)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(225, 29, 72, 0.4)';
            }}
          >
            <Search size={18} />
            Find Blood Donors Now
          </button>

          <button
            onClick={onRegisterClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-md)',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.borderColor = 'var(--primary)';
              e.currentTarget.style.color = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.color = 'var(--text-primary)';
            }}
          >
            <UserPlus size={18} />
            Register as a Lifesaver
          </button>
        </div>
      </div>

      {/* KPI Stats Highlights Bar */}
      <div style={{
        marginTop: '44px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px'
      }}>
        {/* Metric 1 */}
        <div className="glass-card" style={{
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'rgba(225, 29, 72, 0.12)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
              {total}
            </div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
              Registered Voluntary Donors
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card" style={{
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Droplets size={24} />
          </div>
          <div>
            <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
              {available}
            </div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
              Ready to Donate Today
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card" style={{
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'rgba(59, 130, 246, 0.12)',
            color: 'var(--info)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Clock size={24} />
          </div>
          <div>
            <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
              &lt; 15 mins
            </div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
              Avg. Direct Response
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-card" style={{
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'rgba(245, 158, 11, 0.12)',
            color: 'var(--warning)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
              8 / 8
            </div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
              All Blood Types Supported
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
