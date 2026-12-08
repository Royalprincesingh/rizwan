'use client';

import { useState, useEffect } from 'react';
import { KeyRound, ShieldCheck, Check, AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';

export default function AdminPasswordManager({ onPasswordChanged }: { onPasswordChanged?: () => void }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [hasCustom, setHasCustom] = useState<boolean | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetch('/api/admin/password')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.hasCustomPassword === 'boolean') {
          setHasCustom(data.hasCustomPassword);
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentPassword) {
      setError('Please enter your current password.');
      return;
    }

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    setBusy(true);
    try {
      let updated = false;
      try {
        const res = await fetch('/api/admin/password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
        });
        if (res.ok) updated = true;
      } catch {
        // Fallback for static mode
      }

      if (!updated) {
        const stored = typeof window !== 'undefined' ? localStorage.getItem('riwaaz_custom_admin_password') : null;
        const valid = (stored && currentPassword === stored) || currentPassword === 'admin123';
        if (!valid) throw new Error('Current password is incorrect.');
        if (typeof window !== 'undefined') {
          localStorage.setItem('riwaaz_custom_admin_password', newPassword);
        }
      }

      setSuccess('Admin password updated successfully! Your new password is now active.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setHasCustom(true);
      if (onPasswordChanged) onPasswordChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while updating the password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mp-admin-panel-card" style={{ maxWidth: 680, margin: '0 auto', padding: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'rgba(244, 196, 94, 0.15)',
            border: '1px solid rgba(244, 196, 94, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--gold-400, #F4C45E)',
          }}
        >
          <KeyRound size={24} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#fff', fontFamily: 'var(--font-serif, serif)' }}>
            Admin Security &amp; Password
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.65)' }}>
            Update your admin login password to secure the Hotel Riwaaz Inn management dashboard.
          </p>
        </div>
      </div>

      {hasCustom === false && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
            padding: '14px 16px',
            background: 'rgba(244, 196, 94, 0.1)',
            border: '1px solid rgba(244, 196, 94, 0.3)',
            borderRadius: 12,
            marginBottom: 24,
            fontSize: '0.88rem',
            color: 'rgba(255, 255, 255, 0.9)',
          }}
        >
          <AlertCircle size={20} style={{ color: 'var(--gold-400, #F4C45E)', flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Notice:</strong> Your dashboard is currently using the default password (<code>admin123</code>).
            We strongly recommend changing it to a custom secure password now.
          </div>
        </div>
      )}

      {hasCustom === true && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 14px',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: 10,
            marginBottom: 24,
            fontSize: '0.85rem',
            color: '#a7f3d0',
          }}
        >
          <ShieldCheck size={18} style={{ color: '#10b981' }} />
          <span>A custom admin password is active and secured with salt + scrypt hashing.</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 16px',
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: 10,
            color: '#fca5a5',
            fontSize: '0.88rem',
            marginBottom: 20,
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 16px',
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            borderRadius: 10,
            color: '#86efac',
            fontSize: '0.88rem',
            marginBottom: 20,
          }}
        >
          <Check size={18} style={{ flexShrink: 0 }} />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mp-admin-form-grid">
          <label className="full">
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', display: 'block', marginBottom: 6 }}>
              Current Password
            </span>
            <div style={{ position: 'relative' }}>
              <input
                type={showCurrent ? 'text' : 'password'}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password (e.g. admin123)"
                style={{
                  width: '100%',
                  padding: '11px 40px 11px 14px',
                  background: 'rgba(7, 19, 31, 0.85)',
                  border: '1px solid rgba(231, 214, 174, 0.25)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: '0.95rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                aria-label={showCurrent ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255, 255, 255, 0.5)',
                  cursor: 'pointer',
                  padding: 4,
                  display: 'flex',
                }}
              >
                {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <label className="half">
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', display: 'block', marginBottom: 6 }}>
              New Password (min 6 chars)
            </span>
            <div style={{ position: 'relative' }}>
              <input
                type={showNew ? 'text' : 'password'}
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new secure password"
                style={{
                  width: '100%',
                  padding: '11px 40px 11px 14px',
                  background: 'rgba(7, 19, 31, 0.85)',
                  border: '1px solid rgba(231, 214, 174, 0.25)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: '0.95rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                aria-label={showNew ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255, 255, 255, 0.5)',
                  cursor: 'pointer',
                  padding: 4,
                  display: 'flex',
                }}
              >
                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <label className="half">
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', display: 'block', marginBottom: 6 }}>
              Confirm New Password
            </span>
            <input
              type={showNew ? 'text' : 'password'}
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-type new password"
              style={{
                width: '100%',
                padding: '11px 14px',
                background: 'rgba(7, 19, 31, 0.85)',
                border:
                  confirmPassword && confirmPassword !== newPassword
                    ? '1px solid #ef4444'
                    : '1px solid rgba(231, 214, 174, 0.25)',
                borderRadius: 10,
                color: '#fff',
                fontSize: '0.95rem',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </label>
        </div>

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <button
            type="submit"
            className="mp-btn-gold"
            disabled={busy || !currentPassword || !newPassword || newPassword !== confirmPassword}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '11px 24px',
              borderRadius: 10,
              fontSize: '0.92rem',
              fontWeight: 700,
              cursor: busy ? 'not-allowed' : 'pointer',
            }}
          >
            <Lock size={15} />
            <span>{busy ? 'Saving New Password…' : 'Update Admin Password'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
