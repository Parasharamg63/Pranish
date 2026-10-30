import { useState } from 'react';
import { 
  GitCompare, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Info
} from 'lucide-react';
import { BLOOD_GROUPS, BLOOD_COMPATIBILITY } from '../data/bloodData';

export default function CompatibilityMatrix({ onSelectGroupForSearch }) {
  const [selectedGroup, setSelectedGroup] = useState('O-');

  const info = BLOOD_COMPATIBILITY[selectedGroup] || BLOOD_COMPATIBILITY['O-'];

  return (
    <section id="matrix" style={{
      maxWidth: '1280px',
      margin: '60px auto 0',
      padding: '0 20px'
    }}>
      {/* Section Header */}
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 36px' }}>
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
          marginBottom: '12px'
        }}>
          <GitCompare size={15} />
          Interactive Compatibility Guide
        </div>
        <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 800, margin: '0 0 8px', color: 'var(--text-primary)' }}>
          Blood Group Matching & Transfusion Matrix
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', margin: 0 }}>
          Select any blood type below to explore red blood cell donation and reception compatibility rules.
        </p>
      </div>

      {/* Blood Group Tabs */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '28px'
      }}>
        {BLOOD_GROUPS.map((group) => {
          const isSelected = selectedGroup === group;
          const gInfo = BLOOD_COMPATIBILITY[group];
          return (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              style={{
                padding: '10px 18px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 800,
                backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-card)',
                color: isSelected ? '#ffffff' : 'var(--text-primary)',
                border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border-subtle)'}`,
                boxShadow: isSelected ? '0 6px 16px rgba(225, 29, 72, 0.4)' : 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <span>{group}</span>
              {gInfo?.badge && (
                <span style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: '10px',
                  backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.25)' : 'var(--bg-card-subtle)',
                  color: isSelected ? '#ffffff' : 'var(--text-muted)'
                }}>
                  {gInfo.badge.split(' ')[0]}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Spotlight Card for Selected Blood Group */}
      <div className="glass-panel" style={{
        padding: '32px',
        marginBottom: '36px',
        border: '1px solid var(--border-subtle)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          alignItems: 'center'
        }}>
          {/* Left: Blood Group Badge & Description */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #e11d48, #9f1239)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 800,
                boxShadow: '0 6px 20px rgba(225, 29, 72, 0.45)'
              }}>
                {info.group}
              </div>

              <div>
                <span style={{
                  fontSize: '12px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--primary)',
                  letterSpacing: '0.04em'
                }}>
                  {info.badge || 'Blood Type'}
                </span>
                <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '2px 0 0', color: 'var(--text-primary)' }}>
                  Type {info.group} Profile
                </h3>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Found in approximately {info.prevalence} of the global population
                </span>
              </div>
            </div>

            <p style={{
              fontSize: '15px',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '20px'
            }}>
              {info.description}
            </p>

            <button
              onClick={() => onSelectGroupForSearch && onSelectGroupForSearch(info.group)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '10px',
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--primary)',
                backgroundColor: 'var(--primary-light)',
                border: '1px solid rgba(225, 29, 72, 0.35)'
              }}
            >
              <span>Search Available {info.group} Donors in Directory</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Right: Dual Compatibility Visual Panes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Give blood to */}
            <div style={{
              padding: '18px 20px',
              borderRadius: '14px',
              backgroundColor: 'var(--bg-card-subtle)',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '10px'
              }}>
                <ArrowRight size={16} style={{ color: 'var(--primary)' }} />
                <span>Can GIVE Red Blood Cells To:</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {info.canGiveTo.map((g) => (
                  <span
                    key={g}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(225, 29, 72, 0.15)',
                      color: 'var(--primary)',
                      border: '1px solid rgba(225, 29, 72, 0.35)',
                      fontWeight: 800,
                      fontSize: '14px'
                    }}
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            {/* Receive blood from */}
            <div style={{
              padding: '18px 20px',
              borderRadius: '14px',
              backgroundColor: 'var(--bg-card-subtle)',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '10px'
              }}>
                <ArrowLeft size={16} style={{ color: 'var(--success)' }} />
                <span>Can RECEIVE Red Blood Cells From:</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {info.canReceiveFrom.map((g) => (
                  <span
                    key={g}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(16, 185, 129, 0.15)',
                      color: 'var(--success)',
                      border: '1px solid rgba(16, 185, 129, 0.35)',
                      fontWeight: 800,
                      fontSize: '14px'
                    }}
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Quick Glance Grid */}
      <div className="glass-panel" style={{
        padding: '24px',
        borderRadius: '18px',
        overflowX: 'auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Info size={16} style={{ color: 'var(--primary)' }} />
          <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
            Complete Compatibility Transfusion Table
          </h4>
        </div>

        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '13px',
          textAlign: 'center'
        }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <th style={{ padding: '10px', textAlign: 'left', color: 'var(--text-secondary)' }}>Donor Group \ Recipient</th>
              {BLOOD_GROUPS.map((g) => (
                <th key={g} style={{ padding: '10px', color: 'var(--text-primary)', fontWeight: 800 }}>{g}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BLOOD_GROUPS.map((donorGroup) => {
              const donorCompat = BLOOD_COMPATIBILITY[donorGroup];
              return (
                <tr 
                  key={donorGroup} 
                  style={{
                    borderBottom: '1px solid var(--border-subtle)',
                    backgroundColor: selectedGroup === donorGroup ? 'var(--primary-light)' : 'transparent'
                  }}
                >
                  <td style={{ padding: '10px', textAlign: 'left', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {donorGroup}
                  </td>
                  {BLOOD_GROUPS.map((recipientGroup) => {
                    const isCompatible = donorCompat?.canGiveTo?.includes(recipientGroup);
                    return (
                      <td key={recipientGroup} style={{ padding: '10px' }}>
                        {isCompatible ? (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(16, 185, 129, 0.15)',
                            color: 'var(--success)'
                          }}>
                            <Check size={14} />
                          </span>
                        ) : (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--bg-card-subtle)',
                            color: 'var(--text-muted)'
                          }}>
                            -
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
