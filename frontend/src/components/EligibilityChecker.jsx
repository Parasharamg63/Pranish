import { useState } from 'react';
import { 
  CheckCircle2, 
  Heart, 
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { ELIGIBILITY_QUESTIONS } from '../data/bloodData';

export default function EligibilityChecker({ onRegisterClick }) {
  const [answers, setAnswers] = useState({
    age: true,
    weight: true,
    interval: true,
    health: true
  });

  const handleToggle = (id, val) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const isAllEligible = Object.values(answers).every((val) => val === true);

  return (
    <section id="eligibility" style={{
      maxWidth: '1280px',
      margin: '60px auto 0',
      padding: '0 20px'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 36px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          borderRadius: '20px',
          backgroundColor: 'var(--success-bg)',
          color: 'var(--success)',
          fontSize: '13px',
          fontWeight: 700,
          marginBottom: '12px'
        }}>
          <ShieldCheck size={15} />
          Quick Self-Assessment
        </div>
        <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 800, margin: '0 0 8px', color: 'var(--text-primary)' }}>
          Can You Donate Blood Today?
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', margin: 0 }}>
          Answer 4 quick health questions to check if you are eligible to safely give blood right now.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
        alignItems: 'stretch'
      }}>
        {/* Left: 4 Questions Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {ELIGIBILITY_QUESTIONS.map((q, idx) => {
            const isYes = answers[q.id];

            return (
              <div 
                key={q.id}
                className="glass-card"
                style={{
                  padding: '18px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  borderRadius: '14px',
                  borderLeft: `4px solid ${isYes ? 'var(--success)' : 'var(--danger)'}`
                }}
              >
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 4px', color: 'var(--text-primary)' }}>
                    {idx + 1}. {q.question}
                  </h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                    {q.description}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <button
                    onClick={() => handleToggle(q.id, true)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 700,
                      backgroundColor: isYes ? 'var(--success)' : 'var(--bg-card-subtle)',
                      color: isYes ? '#ffffff' : 'var(--text-secondary)',
                      border: `1px solid ${isYes ? 'var(--success)' : 'var(--border-subtle)'}`,
                      transition: 'all 0.2s'
                    }}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => handleToggle(q.id, false)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 700,
                      backgroundColor: !isYes ? 'var(--danger)' : 'var(--bg-card-subtle)',
                      color: !isYes ? '#ffffff' : 'var(--text-secondary)',
                      border: `1px solid ${!isYes ? 'var(--danger)' : 'var(--border-subtle)'}`,
                      transition: 'all 0.2s'
                    }}
                  >
                    No
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Outcome Summary Card */}
        <div className="glass-panel" style={{
          padding: '32px',
          borderRadius: '18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: `2px solid ${isAllEligible ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`
        }}>
          <div>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              backgroundColor: isAllEligible ? 'var(--success-bg)' : 'var(--danger-bg)',
              color: isAllEligible ? 'var(--success)' : 'var(--danger)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              {isAllEligible ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
            </div>

            <h3 style={{
              fontSize: '22px',
              fontWeight: 800,
              color: isAllEligible ? 'var(--success)' : 'var(--danger)',
              marginBottom: '10px'
            }}>
              {isAllEligible ? 'You Are Eligible to Donate!' : 'Temporarily Ineligible'}
            </h3>

            <p style={{
              fontSize: '14px',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '20px'
            }}>
              {isAllEligible
                ? 'Great news! You meet all preliminary criteria for voluntary whole blood donation. Your single donation can save up to 3 patient lives in emergency trauma and surgery.'
                : 'Based on your answers, you may need to wait before giving blood. For your own safety and patient health, donation intervals or health recovery periods must be observed.'}
            </p>

            <div style={{
              padding: '14px',
              borderRadius: '10px',
              backgroundColor: 'var(--bg-card-subtle)',
              fontSize: '12px',
              color: 'var(--text-muted)',
              lineHeight: 1.5,
              marginBottom: '20px'
            }}>
              <strong>Tip Before Donating:</strong> Drink 16 oz of water, eat a healthy meal rich in iron, avoid fatty foods, and get at least 7-8 hours of sound sleep.
            </div>
          </div>

          {isAllEligible && (
            <button
              onClick={onRegisterClick}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 700,
                color: '#ffffff',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Heart size={18} />
              Register as Donor Now
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
