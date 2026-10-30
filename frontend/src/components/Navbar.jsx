import { useState } from 'react';
import { 
  Droplet, 
  Sun, 
  Moon, 
  PlusCircle, 
  AlertTriangle, 
  Menu, 
  X, 
  RefreshCw
} from 'lucide-react';

export default function Navbar({ 
  theme, 
  toggleTheme, 
  onOpenRegister, 
  onOpenEmergency, 
  serverStatus,
  onRefresh
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Find Donors', href: '#donors' },
    { label: 'Emergency Requests', href: '#emergency' },
    { label: 'Compatibility Matrix', href: '#matrix' },
    { label: 'Eligibility Quiz', href: '#eligibility' },
    { label: 'Blood Inventory', href: '#stats' },
  ];

  return (
    <header className="navbar-container" style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      width: '100%',
      backgroundColor: 'var(--bg-glass)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-subtle)',
      transition: 'background-color 0.3s ease, border-color 0.3s ease'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
      }}>
        {/* Brand Logo */}
        <a href="#" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px', 
          textDecoration: 'none' 
        }}>
          <div style={{
            position: 'relative',
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #e11d48, #be123c)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(225, 29, 72, 0.45)',
          }}>
            <Droplet size={22} color="#ffffff" fill="#ffffff" className="animate-heartbeat" />
            <div style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              border: '2px solid var(--bg-surface)'
            }} />
          </div>
          <div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px' 
            }}>
              <span style={{ 
                fontFamily: 'var(--font-heading)', 
                fontWeight: 800, 
                fontSize: '22px', 
                color: 'var(--text-primary)',
                letterSpacing: '-0.03em'
              }}>
                Life<span style={{ color: 'var(--primary)' }}>Drop</span>
              </span>
            </div>
            <span style={{ 
              fontSize: '11px', 
              fontWeight: 600, 
              color: 'var(--text-muted)', 
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              display: 'block',
              marginTop: '-2px'
            }}>
              Emergency Blood Network
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px'
        }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Section: Status, Theme, and Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Server Connection Pill */}
          <div 
            title={serverStatus?.isOnline ? 'Connected to local MongoDB API' : 'Using Demo / Offline Cache'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 10px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              backgroundColor: serverStatus?.isOnline ? 'var(--success-bg)' : 'var(--warning-bg)',
              color: serverStatus?.isOnline ? 'var(--success)' : 'var(--warning)',
              border: `1px solid ${serverStatus?.isOnline ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.25)'}`
            }}
          >
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: serverStatus?.isOnline ? 'var(--success)' : 'var(--warning)',
              display: 'inline-block'
            }} />
            <span className="hide-on-mobile">
              {serverStatus?.isOnline ? 'MongoDB Live' : 'Demo Fallback'}
            </span>
            <button 
              onClick={onRefresh} 
              style={{ padding: '0', display: 'flex', alignItems: 'center', color: 'inherit' }}
              title="Refresh connection"
            >
              <RefreshCw size={11} />
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--bg-card-subtle)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={17} style={{ color: '#f59e0b' }} /> : <Moon size={17} style={{ color: '#6366f1' }} />}
          </button>

          {/* Post Emergency Need Button */}
          <button
            onClick={onOpenEmergency}
            className="hide-on-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 700,
              color: 'var(--primary)',
              backgroundColor: 'var(--primary-light)',
              border: '1px solid rgba(225, 29, 72, 0.35)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary)';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary-light)';
              e.currentTarget.style.color = 'var(--primary)';
            }}
          >
            <AlertTriangle size={15} />
            Request Blood
          </button>

          {/* Register as Donor Button */}
          <button
            onClick={onOpenRegister}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 700,
              color: '#ffffff',
              background: 'linear-gradient(135deg, #e11d48, #be123c)',
              boxShadow: '0 4px 12px rgba(225, 29, 72, 0.35)',
              border: 'none',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(225, 29, 72, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(225, 29, 72, 0.35)';
            }}
          >
            <PlusCircle size={15} />
            <span className="hide-on-mobile">Donate Blood</span>
            <span className="show-on-mobile-inline">Donate</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-primary)'
            }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-menu-dropdown" style={{
          padding: '16px 20px',
          borderTop: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                padding: '8px 0',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              {link.label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '10px', paddingTop: '8px' }}>
            <button
              onClick={() => {
                onOpenEmergency();
                setMobileMenuOpen(false);
              }}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--primary)',
                backgroundColor: 'var(--primary-light)',
                border: '1px solid rgba(225, 29, 72, 0.35)'
              }}
            >
              Emergency Request
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
