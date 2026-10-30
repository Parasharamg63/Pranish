import { useState } from 'react';
import { 
  X, 
  UserPlus, 
  Heart, 
  MapPin, 
  Sparkles
} from 'lucide-react';
import { BLOOD_GROUPS, BLOOD_COMPATIBILITY } from '../data/bloodData';

export default function RegisterDonorModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodGroup: 'O+',
    city: '',
    age: 26,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please enter your full name (minimum 2 characters)';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.phone.trim() || !/^[0-9+\s()-]{7,15}$/.test(formData.phone.trim())) {
      errs.phone = 'Please provide a valid contact number (7-15 digits)';
    }
    if (!formData.city.trim()) {
      errs.city = 'Please specify your city or district';
    }
    if (!formData.bloodGroup) {
      errs.bloodGroup = 'Please select your blood group';
    }
    if (formData.age < 18 || formData.age > 65) {
      errs.age = 'Donors must be between 18 and 65 years old';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleBloodGroupSelect = (group) => {
    setFormData((prev) => ({ ...prev, bloodGroup: group }));
    if (errors.bloodGroup) {
      setErrors((prev) => ({ ...prev, bloodGroup: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      await onSubmit({
        ...formData,
        age: Number(formData.age),
        lastDonationDate: formData.lastDonationDate ? new Date(formData.lastDonationDate) : null
      });
      onClose();
    } catch (err) {
      setErrors({ form: err.message || 'Failed to submit registration' });
    } finally {
      setSubmitting(false);
    }
  };

  const compat = BLOOD_COMPATIBILITY[formData.bloodGroup];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 999,
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'slideDownFade 0.25s ease forwards'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '920px',
        maxHeight: '90vh',
        overflowY: 'auto',
        backgroundColor: 'var(--bg-surface)',
        borderRadius: '20px',
        padding: '32px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        border: '1px solid var(--border-subtle)'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            color: 'var(--text-muted)',
            padding: '4px'
          }}
        >
          <X size={22} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #e11d48, #be123c)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(225, 29, 72, 0.4)'
          }}>
            <UserPlus size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              Join as a LifeDrop Blood Donor
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>
              Your voluntary commitment can save patients in surgeries, emergencies, and intensive care.
            </p>
          </div>
        </div>

        {errors.form && (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.12)',
            color: 'var(--danger)',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '20px',
            fontWeight: 600
          }}>
            {errors.form}
          </div>
        )}

        {/* Two-Column Grid: Form on Left, Live Card Preview on Right */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '32px'
        }}>
          {/* Left: Registration Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Blood Group Selector (High Prominence) */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-secondary)' }}>
                Select Your Blood Group *
              </label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '8px'
              }}>
                {BLOOD_GROUPS.map((group) => {
                  const isSelected = formData.bloodGroup === group;
                  return (
                    <button
                      type="button"
                      key={group}
                      onClick={() => handleBloodGroupSelect(group)}
                      style={{
                        padding: '10px 6px',
                        borderRadius: '10px',
                        fontSize: '15px',
                        fontWeight: 800,
                        backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-card-subtle)',
                        color: isSelected ? '#ffffff' : 'var(--text-primary)',
                        border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border-subtle)'}`,
                        boxShadow: isSelected ? '0 4px 12px rgba(225, 29, 72, 0.35)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {group}
                    </button>
                  );
                })}
              </div>
              {errors.bloodGroup && (
                <span style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                  {errors.bloodGroup}
                </span>
              )}
            </div>

            {/* Name */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Jordan Miller"
                value={formData.name}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: `1px solid ${errors.name ? 'var(--danger)' : 'var(--border-subtle)'}`,
                  backgroundColor: 'var(--bg-card-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              {errors.name && (
                <span style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                  {errors.name}
                </span>
              )}
            </div>

            {/* Email & Phone */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.email ? 'var(--danger)' : 'var(--border-subtle)'}`,
                    backgroundColor: 'var(--bg-card-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                {errors.email && (
                  <span style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                    {errors.email}
                  </span>
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1-555-0199"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.phone ? 'var(--danger)' : 'var(--border-subtle)'}`,
                    backgroundColor: 'var(--bg-card-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                {errors.phone && (
                  <span style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            {/* City & Age */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                  City / District *
                </label>
                <input
                  type="text"
                  name="city"
                  placeholder="e.g. Boston, MA"
                  value={formData.city}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.city ? 'var(--danger)' : 'var(--border-subtle)'}`,
                    backgroundColor: 'var(--bg-card-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                {errors.city && (
                  <span style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                    {errors.city}
                  </span>
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                  Age (18-65) *
                </label>
                <input
                  type="number"
                  name="age"
                  min="18"
                  max="65"
                  value={formData.age}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.age ? 'var(--danger)' : 'var(--border-subtle)'}`,
                    backgroundColor: 'var(--bg-card-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {/* Gender & Last Donation Date */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-card-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                  Last Donated (Optional)
                </label>
                <input
                  type="date"
                  name="lastDonationDate"
                  value={formData.lastDonationDate}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-card-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {/* Notes / Health notes */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                Donor Bio & Medical Availability Notes
              </label>
              <textarea
                name="notes"
                rows={2}
                placeholder="e.g. Healthy voluntary donor, regular jogger, free on weekends..."
                value={formData.notes}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-card-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  outline: 'none',
                  resize: 'none'
                }}
              />
            </div>

            {/* Checkbox: Available Now */}
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}>
              <input
                type="checkbox"
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleChange}
                style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
              />
              <span>I am currently available and ready to donate if contacted</span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              style={{
                marginTop: '10px',
                padding: '14px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 700,
                color: '#ffffff',
                background: 'linear-gradient(135deg, #e11d48, #be123c)',
                boxShadow: '0 4px 14px rgba(225, 29, 72, 0.4)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <Heart size={18} />
              {submitting ? 'Registering Donor...' : 'Complete Registration & Save Lives'}
            </button>
          </form>

          {/* Right: Live Preview Card & Blood Info */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Live Directory Preview:
              </span>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                This is how other users and hospitals will see your card in the registry.
              </p>

              {/* Preview Card */}
              <div className="glass-card" style={{
                padding: '20px',
                borderRadius: '16px',
                borderTop: '4px solid var(--primary)',
                backgroundColor: 'var(--bg-card)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #e11d48, #9f1239)',
                      color: '#ffffff',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '17px',
                      boxShadow: '0 4px 12px rgba(225, 29, 72, 0.35)'
                    }}>
                      <span>{formData.bloodGroup}</span>
                      <span style={{ fontSize: '8px' }}>BLOOD</span>
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {formData.name.trim() || 'Your Name'}
                      </h4>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {formData.age} yrs • {formData.gender}
                      </span>
                    </div>
                  </div>

                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: '12px',
                    backgroundColor: formData.isAvailable ? 'var(--success-bg)' : 'var(--bg-card-subtle)',
                    color: formData.isAvailable ? 'var(--success)' : 'var(--text-muted)'
                  }}>
                    {formData.isAvailable ? '● Available' : '● Resting'}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <MapPin size={14} style={{ color: 'var(--primary)' }} />
                  <span>{formData.city.trim() || 'Your City / District'}</span>
                </div>

                <p style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  fontStyle: 'italic',
                  backgroundColor: 'var(--bg-card-subtle)',
                  padding: '8px',
                  borderRadius: '6px',
                  margin: '8px 0 12px'
                }}>
                  "{formData.notes.trim() || 'No additional notes provided'}"
                </p>

                <div style={{
                  display: 'flex',
                  gap: '8px',
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '12px'
                }}>
                  <div style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--primary)',
                    color: '#ffffff',
                    fontSize: '12px',
                    fontWeight: 700,
                    textAlign: 'center'
                  }}>
                    Direct Call: {formData.phone.trim() || '+1-XXX-XXXX'}
                  </div>
                </div>
              </div>
            </div>

            {/* Biological Fact Highlight */}
            {compat && (
              <div style={{
                padding: '16px',
                borderRadius: '12px',
                backgroundColor: 'var(--bg-card-subtle)',
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', fontWeight: 700, fontSize: '13px', marginBottom: '6px' }}>
                  <Sparkles size={16} />
                  <span>Your Blood Group Impact ({formData.bloodGroup})</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  {compat.description}
                </p>
                <div style={{ marginTop: '10px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  Can safely give to: <strong>{compat.canGiveTo.join(', ')}</strong>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
