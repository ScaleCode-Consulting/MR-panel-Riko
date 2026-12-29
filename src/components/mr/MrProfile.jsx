import React, { useEffect, useState } from 'react';
import { mrApi } from '../../api/mrService';

export function MrProfile({ user }) {
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const res = await mrApi.getProfile();
        if (active && res) setProfile(res);
      } catch {
        // Fall back to session user
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const initials = (profile?.name || 'MR')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mr-main">
      <div className="mr-page-header">
        <h1 className="font-display mr-page-title">My Profile</h1>
      </div>

      <div className="mr-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          {profile?.photoUrl ? (
            <img
              src={profile.photoUrl}
              alt={profile.name}
              style={{ width: 72, height: 72, borderRadius: '50%', objectFit: 'cover' }}
            />
          ) : (
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                backgroundColor: 'var(--color-tint-blue)',
                border: '2px solid var(--color-gold-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 22,
                color: 'var(--color-navy-primary)',
              }}
            >
              {initials}
            </div>
          )}

          <div>
            <h2 className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>
              {profile?.name}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-body)' }}>
              {profile?.employeeId} &middot; {profile?.territory || 'Field Force'}
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              <span className={`mr-badge ${profile?.verified ? 'mr-badge--green' : 'mr-badge--gold'}`}>
                {profile?.verified ? 'Verified' : 'Pending Verification'}
              </span>
              <span className={`mr-badge ${profile?.active ? 'mr-badge--blue' : 'mr-badge--gray'}`}>
                {profile?.active ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        </div>

        <div className="mr-grouped-list" style={{ marginTop: 20 }}>
          {[
            ['Mobile', profile?.mobile],
            ['Email', profile?.email],
            ['Qualification', profile?.qualification],
            ['Date of Birth', profile?.dob],
            ['Gender', profile?.gender],
            ['Role', profile?.role || 'MR'],
          ].map(([label, val]) => (
            <div key={label} className="mr-grouped-row">
              <span style={{ fontSize: 13, fontWeight: 600, color: '#526277' }}>{label}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-heading)' }}>
                {val || '—'}
              </span>
            </div>
          ))}
        </div>

        {loading && (
          <p style={{ marginTop: 12, fontSize: 12, color: 'var(--color-text-body)' }}>
            Refreshing profile...
          </p>
        )}

        <div className="mr-alert mr-alert--info" style={{ marginTop: 20 }}>
          Profile editing and password changes will be enabled once backend policy is finalized. Contact your administrator for updates.
        </div>
      </div>
    </div>
  );
}
