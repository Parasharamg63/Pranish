import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EmergencyBoard from './components/EmergencyBoard';
import EmergencyModal from './components/EmergencyModal';
import DonorFilter from './components/DonorFilter';
import DonorCard from './components/DonorCard';
import RegisterDonorModal from './components/RegisterDonorModal';
import CompatibilityMatrix from './components/CompatibilityMatrix';
import EligibilityChecker from './components/EligibilityChecker';
import DonorStats from './components/DonorStats';
import Footer from './components/Footer';
import Toast from './components/Toast';

import { 
  getDonors, 
  getStats, 
  createDonor, 
  updateDonorAvailability, 
  removeDonor, 
  triggerSeed,
  checkServerHealth 
} from './services/api';
import { INITIAL_EMERGENCY_REQUESTS, FALLBACK_DONORS } from './data/bloodData';
import { RefreshCw, Droplets, Search } from 'lucide-react';
import './App.css';

export default function App() {
  // Theme state: dark mode as default for modern medical sleek aesthetic
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('lifedrop-theme') || 'dark';
  });

  // Database and server state
  const [serverStatus, setServerStatus] = useState({ isOnline: true });
  const [loading, setLoading] = useState(true);
  const [donors, setDonors] = useState([]);
  const [stats, setStats] = useState(null);

  // Modals state
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);

  // Filters state
  const [filters, setFilters] = useState({
    bloodGroup: 'ALL',
    city: '',
    available: false,
    search: ''
  });

  // Emergency requests state (synced with localStorage)
  const [emergencyRequests, setEmergencyRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('lifedrop-emergency-requests');
      return saved ? JSON.parse(saved) : INITIAL_EMERGENCY_REQUESTS;
    } catch {
      return INITIAL_EMERGENCY_REQUESTS;
    }
  });

  // Toast feedback state
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4000);
  }, []);

  // Update HTML data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('lifedrop-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sync emergency requests to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lifedrop-emergency-requests', JSON.stringify(emergencyRequests));
    } catch (e) {
      console.warn('Failed to save emergency requests to localStorage:', e);
    }
  }, [emergencyRequests]);

  // Load donors and stats
  const loadData = useCallback(async (currentFilters = filters) => {
    try {
      setLoading(true);
      // First check health
      const health = await checkServerHealth();
      setServerStatus(health);

      if (health.isOnline) {
        const [donorsRes, statsRes] = await Promise.all([
          getDonors(currentFilters),
          getStats().catch(() => null)
        ]);

        if (donorsRes && donorsRes.success) {
          setDonors(donorsRes.data || []);
        }

        if (statsRes && statsRes.success) {
          setStats(statsRes.data);
        }
      } else {
        // Fallback to local demo data
        console.warn('Backend unavailable, using fallback mock dataset.');
        let filtered = [...FALLBACK_DONORS];

        if (currentFilters.bloodGroup && currentFilters.bloodGroup !== 'ALL') {
          filtered = filtered.filter((d) => d.bloodGroup === currentFilters.bloodGroup);
        }
        if (currentFilters.city && currentFilters.city.trim()) {
          const cityTerm = currentFilters.city.toLowerCase().trim();
          filtered = filtered.filter((d) => d.city.toLowerCase().includes(cityTerm));
        }
        if (currentFilters.available) {
          filtered = filtered.filter((d) => d.isAvailable === true);
        }
        if (currentFilters.search && currentFilters.search.trim()) {
          const s = currentFilters.search.toLowerCase().trim();
          filtered = filtered.filter((d) => 
            d.name.toLowerCase().includes(s) || 
            d.phone.includes(s) || 
            d.city.toLowerCase().includes(s)
          );
        }

        setDonors(filtered);

        // Compute local stats
        const groupMap = {};
        FALLBACK_DONORS.forEach((d) => {
          groupMap[d.bloodGroup] = (groupMap[d.bloodGroup] || 0) + 1;
        });

        setStats({
          totalDonors: FALLBACK_DONORS.length,
          availableDonors: FALLBACK_DONORS.filter((d) => d.isAvailable).length,
          bloodGroupMap: groupMap,
          topCities: [
            { city: 'Boston', count: 1 },
            { city: 'New York', count: 1 },
            { city: 'Chicago', count: 1 },
            { city: 'San Francisco', count: 1 },
            { city: 'Houston', count: 1 }
          ]
        });
      }
    } catch (err) {
      console.error('Error loading data:', err);
      showToast('Could not sync with database: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filters, showToast]);

  // Initial load
  useEffect(() => {
    loadData(filters);
  }, [filters, loadData]);

  // Filter change handlers
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      bloodGroup: 'ALL',
      city: '',
      available: false,
      search: ''
    });
  };

  // Donor Registration Handler
  const handleRegisterDonor = async (formData) => {
    if (serverStatus.isOnline) {
      const res = await createDonor(formData);
      showToast(res.message || 'Successfully registered as a life-saving blood donor!');
      loadData(filters);
    } else {
      // Local fallback registration
      const newDonor = {
        _id: `fb-${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString()
      };
      FALLBACK_DONORS.unshift(newDonor);
      setDonors((prev) => [newDonor, ...prev]);
      showToast('Successfully registered in local network!');
    }
  };

  // Toggle Availability Handler
  const handleToggleAvailability = async (id) => {
    try {
      if (serverStatus.isOnline) {
        const res = await updateDonorAvailability(id);
        showToast(res.message || 'Availability updated.');
        loadData(filters);
      } else {
        setDonors((prev) =>
          prev.map((d) =>
            d._id === id ? { ...d, isAvailable: !d.isAvailable } : d
          )
        );
        showToast('Availability status updated.');
      }
    } catch (err) {
      showToast('Failed to update availability: ' + err.message, 'error');
    }
  };

  // Delete Donor Handler
  const handleDeleteDonor = async (id) => {
    try {
      if (serverStatus.isOnline) {
        const res = await removeDonor(id);
        showToast(res.message || 'Donor registration removed.');
        loadData(filters);
      } else {
        setDonors((prev) => prev.filter((d) => d._id !== id));
        showToast('Donor profile removed.');
      }
    } catch (err) {
      showToast('Failed to delete donor: ' + err.message, 'error');
    }
  };

  // Emergency Request Handler
  const handleCreateEmergencyRequest = (newRequest) => {
    setEmergencyRequests((prev) => [newRequest, ...prev]);
    showToast(`Emergency request for ${newRequest.bloodGroup} published!`, 'success');
  };

  // Direct Call Handler
  const handleDirectCall = (phone) => {
    showToast(`Dialing ${phone}...`, 'info');
  };

  // Share Request Handler
  const handleShareRequest = (req) => {
    const text = `🚨 URGENT BLOOD NEED: ${req.unitsNeeded} unit(s) of ${req.bloodGroup} required for ${req.patientName} at ${req.hospital}, ${req.city}. Contact: ${req.phone} (${req.contactPerson}). Please share!`;
    navigator.clipboard.writeText(text);
    showToast('Emergency alert details copied to clipboard!', 'success');
  };

  // Phone Copy Handler
  const handleCopyPhone = (phone) => {
    showToast(`Phone ${phone} copied to clipboard!`, 'success');
  };

  // Re-seed Handler
  const handleTriggerSeed = async (force = true) => {
    try {
      if (serverStatus.isOnline) {
        const res = await triggerSeed(force);
        showToast(res.message || 'Sample donors seeded successfully.');
        loadData(filters);
      } else {
        showToast('Resetting local sample donors.');
        setDonors([...FALLBACK_DONORS]);
      }
    } catch (err) {
      showToast('Error seeding: ' + err.message, 'error');
    }
  };

  // Scroll to Donors section helper
  const scrollToDonors = () => {
    const el = document.getElementById('donors');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to Emergency section helper
  const scrollToEmergency = () => {
    const el = document.getElementById('emergency');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-wrapper">
      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Navigation Header */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        serverStatus={serverStatus}
        onRefresh={() => loadData(filters)}
      />

      <main className="main-content">
        {/* Hero Section */}
        <Hero
          stats={stats}
          onFindDonorsClick={scrollToDonors}
          onRegisterClick={() => setIsRegisterOpen(true)}
          onEmergencyClick={scrollToEmergency}
        />

        {/* Live Hospital Emergency Requests */}
        <EmergencyBoard
          requests={emergencyRequests}
          onOpenCreateModal={() => setIsEmergencyOpen(true)}
          onDirectCall={handleDirectCall}
          onShareRequest={handleShareRequest}
          onFulfillRequest={() => {}}
        />

        {/* Main Donor Directory Section */}
        <section id="donors" style={{
          maxWidth: '1280px',
          margin: '60px auto 0',
          padding: '0 20px'
        }}>
          {/* Section Header */}
          <div style={{ marginBottom: '24px' }}>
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
              <Droplets size={15} />
              Voluntary Donor Registry
            </div>
            <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              Find Verified Blood Donors Near You
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
              Search by blood type, location, or availability and connect directly with lifesavers in your area.
            </p>
          </div>

          {/* Search & Filter Toolbar */}
          <DonorFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            totalResults={donors.length}
            bloodGroupCounts={stats?.bloodGroupMap || {}}
          />

          {/* Donors Cards Grid */}
          {loading ? (
            <div style={{
              padding: '60px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              color: 'var(--text-secondary)'
            }}>
              <RefreshCw size={32} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
              <p style={{ fontSize: '16px', fontWeight: 600 }}>Syncing donor directory...</p>
            </div>
          ) : donors.length > 0 ? (
            <div className="donors-grid">
              {donors.map((donor) => (
                <DonorCard
                  key={donor._id}
                  donor={donor}
                  onCopyPhone={handleCopyPhone}
                  onToggleAvailability={handleToggleAvailability}
                  onDelete={handleDeleteDonor}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-card-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)'
              }}>
                <Search size={32} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                No Donors Matched Your Search Criteria
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '440px', margin: 0 }}>
                Try adjusting your blood group filter or city location, or register as the first voluntary donor in this category!
              </p>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={handleResetFilters}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--bg-card-subtle)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  Reset All Filters
                </button>
                <button
                  onClick={() => setIsRegisterOpen(true)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: '#ffffff',
                    backgroundColor: 'var(--primary)',
                    boxShadow: '0 4px 12px rgba(225, 29, 72, 0.35)'
                  }}
                >
                  Register as a Donor
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Interactive Compatibility Matrix */}
        <CompatibilityMatrix
          onSelectGroupForSearch={(group) => {
            setFilters((prev) => ({ ...prev, bloodGroup: group }));
            scrollToDonors();
          }}
        />

        {/* Interactive Donor Eligibility Quiz */}
        <EligibilityChecker onRegisterClick={() => setIsRegisterOpen(true)} />

        {/* Network Analytics & Inventory Distribution */}
        <DonorStats stats={stats} onTriggerSeed={handleTriggerSeed} />
      </main>

      {/* Footer */}
      <Footer
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
      />

      {/* Modals */}
      <RegisterDonorModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSubmit={handleRegisterDonor}
      />

      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
        onSubmit={handleCreateEmergencyRequest}
      />
    </div>
  );
}
