import { Search, MapPin, X } from 'lucide-react';
import { BLOOD_GROUPS } from '../data/bloodData';

export default function DonorFilter({ 
  filters, 
  onFilterChange, 
  onResetFilters, 
  totalResults,
  bloodGroupCounts = {}
}) {
  const popularCities = ['Boston', 'New York', 'San Francisco', 'Chicago', 'Houston', 'Seattle', 'Miami', 'Austin'];

  return (
    <div className="glass-panel" style={{
      padding: '24px',
      marginBottom: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      {/* Top Row: Blood Group Selector Pills */}
      <div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Filter By Blood Group:
          </span>
          {filters.bloodGroup !== 'ALL' && (
            <button
              onClick={() => onFilterChange('bloodGroup', 'ALL')}
              style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary)' }}
            >
              Reset to All Groups
            </button>
          )}
        </div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          {/* ALL Button */}
          <button
            onClick={() => onFilterChange('bloodGroup', 'ALL')}
            style={{
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: filters.bloodGroup === 'ALL' ? 'var(--primary)' : 'var(--bg-card-subtle)',
              color: filters.bloodGroup === 'ALL' ? '#ffffff' : 'var(--text-primary)',
              border: `1px solid ${filters.bloodGroup === 'ALL' ? 'var(--primary)' : 'var(--border-subtle)'}`,
              boxShadow: filters.bloodGroup === 'ALL' ? '0 4px 12px rgba(225, 29, 72, 0.35)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <span>All Groups</span>
          </button>

          {/* Individual Blood Group Buttons */}
          {BLOOD_GROUPS.map((group) => {
            const count = bloodGroupCounts[group] || 0;
            const isSelected = filters.bloodGroup === group;

            return (
              <button
                key={group}
                onClick={() => onFilterChange('bloodGroup', group)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-card-subtle)',
                  color: isSelected ? '#ffffff' : 'var(--text-primary)',
                  border: `1px solid ${isSelected ? 'var(--primary)' : 'var(--border-subtle)'}`,
                  boxShadow: isSelected ? '0 4px 12px rgba(225, 29, 72, 0.35)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <span>{group}</span>
                {count > 0 && (
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: '12px',
                    backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.25)' : 'var(--primary-light)',
                    color: isSelected ? '#ffffff' : 'var(--primary)'
                  }}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Middle Row: Search inputs & Available switch */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '16px',
        alignItems: 'center'
      }}>
        {/* Name / Keyword Search */}
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }} />
          <input
            type="text"
            placeholder="Search by donor name, phone, or bio..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            style={{
              width: '100%',
              padding: '11px 14px 11px 40px',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-card-subtle)',
              color: 'var(--text-primary)',
              fontSize: '14px',
              outline: 'none'
            }}
          />
          {filters.search && (
            <button
              onClick={() => onFilterChange('search', '')}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* City Filter Input */}
        <div style={{ position: 'relative' }}>
          <MapPin size={16} style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--primary)'
          }} />
          <input
            type="text"
            placeholder="Filter by city or district..."
            value={filters.city}
            onChange={(e) => onFilterChange('city', e.target.value)}
            style={{
              width: '100%',
              padding: '11px 14px 11px 40px',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-card-subtle)',
              color: 'var(--text-primary)',
              fontSize: '14px',
              outline: 'none'
            }}
          />
          {filters.city && (
            <button
              onClick={() => onFilterChange('city', '')}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Availability Toggle Switch */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          borderRadius: '10px',
          backgroundColor: 'var(--bg-card-subtle)',
          border: '1px solid var(--border-subtle)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: filters.available ? 'var(--success)' : 'var(--text-muted)',
              display: 'inline-block'
            }} />
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
              Available Now Only
            </span>
          </div>

          <button
            onClick={() => onFilterChange('available', !filters.available)}
            style={{
              width: '42px',
              height: '24px',
              borderRadius: '14px',
              backgroundColor: filters.available ? 'var(--success)' : 'var(--border-subtle)',
              position: 'relative',
              padding: '2px',
              transition: 'background-color 0.2s'
            }}
          >
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              transform: filters.available ? 'translateX(18px)' : 'translateX(0)',
              transition: 'transform 0.2s',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }} />
          </button>
        </div>
      </div>

      {/* Quick City Pills & Status Footer */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        paddingTop: '8px',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        {/* City tag suggestions */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
            Popular Cities:
          </span>
          {popularCities.map((c) => (
            <button
              key={c}
              onClick={() => onFilterChange('city', filters.city === c ? '' : c)}
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '3px 8px',
                borderRadius: '6px',
                backgroundColor: filters.city === c ? 'var(--primary)' : 'var(--bg-card)',
                color: filters.city === c ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Results summary & reset */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
            {totalResults} {totalResults === 1 ? 'Donor' : 'Donors'} Found
          </span>

          {(filters.bloodGroup !== 'ALL' || filters.city || filters.search || filters.available) && (
            <button
              onClick={onResetFilters}
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <X size={12} />
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
