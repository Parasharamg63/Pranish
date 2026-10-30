import { BarChart3, RefreshCw } from 'lucide-react';
import { BLOOD_GROUPS } from '../data/bloodData';

export default function DonorStats({ 
  stats, 
  onTriggerSeed 
}) {
  const total = stats?.totalDonors || 0;
  const available = stats?.availableDonors || 0;
  const bloodMap = stats?.bloodGroupMap || {};
  const topCities = stats?.topCities || [];

  const availabilityRate = total > 0 ? Math.round((available / total) * 100) : 0;

  return (
    <section id="stats" style={{
      maxWidth: '1280px',
      margin: '60px auto 0',
      padding: '0 20px'
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        marginBottom: '32px'
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '20px',
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary)',
            fontSize: '13px',
            fontWeight: 700,
            marginBottom: '8px'
          }}>
            <BarChart3 size={15} />
            Live Network Analytics
          </div>
          <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
            Blood Group Distribution & Inventory
          </h2>
        </div>

        <button
          onClick={() => onTriggerSeed(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--text-secondary)',
            backgroundColor: 'var(--bg-card-subtle)',
            border: '1px solid var(--border-subtle)'
          }}
          title="Reset sample donors in database"
        >
          <RefreshCw size={13} />
          Reset Sample Donors
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px'
      }}>
        {/* Left: Blood Group Distribution Bars */}
        <div className="glass-panel" style={{
          padding: '28px',
          borderRadius: '18px'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '20px' }}>
            Registered Donors by Blood Type
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {BLOOD_GROUPS.map((group) => {
              const count = bloodMap[group] || 0;
              const percent = total > 0 ? Math.round((count / total) * 100) : 0;

              return (
                <div key={group}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    fontWeight: 700,
                    marginBottom: '6px'
                  }}>
                    <span style={{ color: 'var(--text-primary)' }}>
                      Group {group}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {count} {count === 1 ? 'Donor' : 'Donors'} ({percent}%)
                    </span>
                  </div>

                  {/* Progress bar container */}
                  <div style={{
                    width: '100%',
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: 'var(--bg-card-subtle)',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${Math.max(percent, 4)}%`,
                      height: '100%',
                      borderRadius: '4px',
                      background: group === 'O-' ? '#dc2626' : group === 'AB+' ? '#059669' : 'var(--primary)',
                      transition: 'width 0.5s ease-out'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Quick Insights & Top Cities */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Readiness gauge card */}
          <div className="glass-panel" style={{
            padding: '24px',
            borderRadius: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'conic-gradient(var(--success) calc(var(--rate, 88) * 1%), var(--bg-card-subtle) 0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-surface)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 800,
                color: 'var(--success)'
              }}>
                {availabilityRate}%
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px' }}>
                Network Readiness Rate
              </h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                {available} of {total} registered voluntary lifesavers are ready for immediate emergency contact today.
              </p>
            </div>
          </div>

          {/* Top Active Cities */}
          <div className="glass-panel" style={{
            padding: '24px',
            borderRadius: '18px',
            flex: 1
          }}>
            <h4 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Top Active Donor Metropolitan Areas
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {topCities.length > 0 ? (
                topCities.map((item, idx) => (
                  <div key={item.city || idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-card-subtle)',
                    fontSize: '13px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: idx === 0 ? 'var(--primary)' : 'var(--bg-card)',
                        color: idx === 0 ? '#ffffff' : 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 800
                      }}>
                        {idx + 1}
                      </span>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        {item.city}
                      </span>
                    </div>

                    <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
                      {item.count} {item.count === 1 ? 'Donor' : 'Donors'}
                    </span>
                  </div>
                ))
              ) : (
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Locations will populate as donors register.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
