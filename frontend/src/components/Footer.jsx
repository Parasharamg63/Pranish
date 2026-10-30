import { Droplet, Shield } from 'lucide-react';

const currentYear = new Date().getFullYear();

export default function Footer({ onOpenRegister, onOpenEmergency }) {
  return (
    <footer style={{
      marginTop: '80px',
      borderTop: '1px solid var(--border-subtle)',
      backgroundColor: 'var(--bg-surface)',
      transition: 'background-color 0.3s ease'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '48px 20px 24px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '36px',
          marginBottom: '40px'
        }}>
          {/* Brand info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #e11d48, #be123c)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}>
                <Droplet size={18} fill="#ffffff" />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>
                Life<span style={{ color: 'var(--primary)' }}>Drop</span>
              </span>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 16px' }}>
              Empowering voluntary blood donors to save lives through instant direct communication and urgent hospital emergency broadcasts.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)' }}>
              <Shield size={14} style={{ color: 'var(--success)' }} />
              <span>Voluntary • Free • Life-Saving</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Platform Navigation
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li>
                <a href="#donors" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Find Blood Donors</a>
              </li>
              <li>
                <a href="#emergency" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Urgent Hospital Requests</a>
              </li>
              <li>
                <a href="#matrix" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Blood Compatibility Matrix</a>
              </li>
              <li>
                <a href="#eligibility" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Donor Eligibility Checker</a>
              </li>
              <li>
                <a href="#stats" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Blood Inventory Analytics</a>
              </li>
            </ul>
          </div>

          {/* Emergency Hotlines */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Emergency Services
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <div style={{
                padding: '12px',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-card-subtle)',
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '2px' }}>
                  Critical Medical Emergency
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  Call Local Emergency: <strong>911 / 112 / 108</strong>
                </div>
              </div>

              <div style={{
                padding: '12px',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-card-subtle)',
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '2px' }}>
                  Red Cross Blood Services
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  Helpline: <strong>1-800-RED-CROSS</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Action Hub */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Get Involved
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              Have 15 minutes to spare? Your donation could be the difference between life and death for someone today.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                onClick={onOpenRegister}
                style={{
                  padding: '10px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#ffffff',
                  backgroundColor: 'var(--primary)',
                  boxShadow: '0 2px 8px rgba(225, 29, 72, 0.3)'
                }}
              >
                Register as Voluntary Donor
              </button>
              <button
                onClick={onOpenEmergency}
                style={{
                  padding: '10px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  backgroundColor: 'var(--primary-light)',
                  border: '1px solid rgba(225, 29, 72, 0.3)'
                }}
              >
                Broadcast Urgent Need
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '12px',
          color: 'var(--text-muted)'
        }}>
          <div>
            &copy; {currentYear} LifeDrop Emergency Blood Network. Dedicated to saving lives.
          </div>
          <div>
            Built with ❤️ for patients, families, and healthcare heroes worldwide.
          </div>
        </div>
      </div>
    </footer>
  );
}
