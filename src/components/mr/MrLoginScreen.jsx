import React, { useState } from 'react';
import { IS_MOCK_MODE, authApi } from '../../api/mrService';
import { DEMO_MR_ACCOUNT } from '../../api/mockDb';
import {
  EyeIcon,
  EyeOffIcon,
  RikoBrandLogo,
} from '../IconsAndMotifs';

export function MrLoginScreen({ onLoginSuccess, onBackToSite, sessionNotice }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await authApi.login({ identifier, password });
      if (!res?.authenticated || !res?.user) {
        setErrorMsg('Unable to verify your session. Please try again.');
        return;
      }
      if (!res.user.active) {
        setErrorMsg('Your account is currently inactive. Please contact your administrator.');
        return;
      }
      if (!res.user.verified) {
        setErrorMsg('Your account is pending verification. Please contact your administrator.');
        return;
      }
      onLoginSuccess(res.user);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to sign in right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mr-login-wrap">
      <div className="mr-login-shell">
        <button type="button" onClick={onBackToSite} className="mr-login-back">
          &larr; RIKO Labs
        </button>

        <div className="mr-login-card">
          <RikoBrandLogo darkText />

          <div style={{ marginTop: 24 }}>
            <h1 className="font-display" style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>
              MR Sign In
            </h1>
            <p style={{ marginTop: 4, fontSize: 14, color: '#526277' }}>
              Use your mobile number, email, or employee ID.
            </p>
          </div>

          {sessionNotice && (
            <div className="mr-alert mr-alert--info" role="status" style={{ marginTop: 16 }}>
              {sessionNotice}
            </div>
          )}

          {errorMsg && (
            <div className="mr-alert mr-alert--error" role="alert" style={{ marginTop: 16 }}>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mr-form-stack" style={{ marginTop: 20 }}>
            <div>
              <label htmlFor="mr-login-id" className="mr-label">
                Identifier
              </label>
              <input
                id="mr-login-id"
                type="text"
                required
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Mobile, email, or RIKO-WB-104"
                className="mr-input"
              />
            </div>

            <div>
              <label htmlFor="mr-login-pw" className="mr-label">
                Password
              </label>
              <div className="mr-input-wrap">
                <input
                  id="mr-login-pw"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="mr-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="mr-input-toggle"
                >
                  {showPassword ? (
                    <EyeOffIcon style={{ width: 18, height: 18 }} />
                  ) : (
                    <EyeIcon style={{ width: 18, height: 18 }} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-riko btn-primary"
              style={{ width: '100%', minHeight: 46, borderRadius: 12 }}
            >
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {IS_MOCK_MODE && (
            <div className="mr-demo-bar">
              <span>
                Demo: <strong>{DEMO_MR_ACCOUNT.employeeId}</strong> / <strong>riko1234</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setIdentifier(DEMO_MR_ACCOUNT.employeeId);
                  setPassword('riko1234');
                }}
                style={{
                  border: 0,
                  background: 'transparent',
                  padding: '4px 0',
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--color-navy-primary)',
                  cursor: 'pointer',
                }}
              >
                Fill credentials
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
