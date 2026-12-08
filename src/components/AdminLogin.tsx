'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { Lock, Eye, EyeOff, ShieldCheck, KeyRound } from 'lucide-react';

export default function AdminLogin({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      let success = false;
      try {
        const res = await fetch('/api/admin/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });
        if (res.ok) success = true;
      } catch {
        // Fallback for static mode
      }

      if (!success) {
        const customPass =
          typeof window !== 'undefined'
            ? localStorage.getItem('riwaaz_custom_admin_password')
            : null;
        const valid = (customPass && password === customPass) || password === 'admin123';
        if (valid) {
          success = true;
        } else {
          throw new Error('Invalid password');
        }
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('riwaaz_admin_session', 'true');
        sessionStorage.setItem('riwaaz_admin_session', 'true');
      }
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <form
        className="mp-admin-panel-card"
        style={{
          maxWidth: 460,
          width: '100%',
          margin: '0 auto',
          padding: '36px 32px',
          background: 'var(--navy-800, #091923)',
          border: '1px solid rgba(244, 196, 94, 0.3)',
          borderRadius: 20,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          color: '#fff',
        }}
        onSubmit={submit}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div
            style={{
              width: 56,
              height: 56,
              margin: '0 auto 16px',
              borderRadius: '50%',
              background: 'rgba(244, 196, 94, 0.12)',
              border: '1px solid rgba(244, 196, 94, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--gold-400, #F4C45E)',
            }}
          >
            <ShieldCheck size={28} />
          </div>
          <h1 style={{ fontSize: '1.65rem', margin: '0 0 6px', color: '#fff', fontFamily: 'var(--font-serif, serif)' }}>
            Admin Sign In
          </h1>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.65)' }}>
            Hotel Riwaaz Inn &mdash; Central Management
          </p>
        </div>

        {!configured && (
          <div
            role="alert"
            style={{
              padding: '12px 14px',
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: 10,
              color: '#fca5a5',
              fontSize: '0.85rem',
              marginBottom: 18,
            }}
          >
            Admin access is not configured on the server.
          </div>
        )}

        <div className="mp-admin-form-grid" style={{ marginBottom: 20 }}>
          <label className="full" style={{ display: 'block' }}>
            <span style={{ display: 'block', marginBottom: 8, fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)' }}>
              Admin Password
            </span>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 42px 12px 16px',
                  background: 'rgba(7, 19, 31, 0.8)',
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
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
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
                  alignItems: 'center',
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              padding: '10px 14px',
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: 10,
              color: '#fca5a5',
              fontSize: '0.85rem',
              marginBottom: 18,
            }}
          >
            {error}
          </div>
        )}

        <div style={{ marginBottom: 20, padding: '10px 14px', background: 'rgba(244, 196, 94, 0.08)', borderRadius: 10, border: '1px solid rgba(244, 196, 94, 0.18)', fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold-400, #F4C45E)', fontWeight: 600, marginBottom: 3 }}>
            <KeyRound size={14} />
            <span>Default Access:</span>
          </div>
          If you haven&apos;t set a custom password yet, default password is <code style={{ color: '#F4C45E', background: 'rgba(0,0,0,0.3)', padding: '2px 5px', borderRadius: 4 }}>admin123</code>. You can change it inside the dashboard.
        </div>

        <button
          type="submit"
          className="mp-btn-gold"
          disabled={busy || !configured}
          style={{
            width: '100%',
            padding: '12px 20px',
            borderRadius: 10,
            fontSize: '0.95rem',
            fontWeight: 700,
            cursor: busy ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Lock size={16} />
          <span>{busy ? 'Signing in…' : 'Sign In to Dashboard'}</span>
        </button>
      </form>
    </section>
  );
}
