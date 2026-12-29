import React, { useCallback, useEffect, useState } from 'react';
import { mrApi } from '../../api/mrService';
import { formatInr } from '../../utils/formatters';
import {
  ActivityIcon,
  CalendarCheckIcon,
  DoctorIcon,
  ShopIcon,
} from '../IconsAndMotifs';

const PERIODS = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: '7 Days' },
  { id: 'month', label: '30 Days' },
];

export function MrDashboard({ user, onNavigate }) {
  const [period, setPeriod] = useState('today');
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSummary = useCallback(async (selectedPeriod) => {
    setLoading(true);
    setError('');
    try {
      const data = await mrApi.getDashboardSummary({ period: selectedPeriod });
      setSummary(data);
    } catch (err) {
      setError(err?.message || 'Unable to load dashboard summary.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await mrApi.getDashboardSummary({ period });
        if (active) {
          setSummary(data);
          setError('');
        }
      } catch (err) {
        if (active) setError(err?.message || 'Unable to load dashboard summary.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [period]);

  return (
    <div className="mr-main">
      <div className="mr-page-header">
        <div>
          <h1 className="font-display mr-page-title">My Dashboard</h1>
          <p style={{ marginTop: 2, fontSize: 13, color: '#526277' }}>
            {user.name} &middot; {user.territory || user.employeeId}
          </p>
        </div>

        <div className="mr-pill-tabs" role="tablist" aria-label="Summary period">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={period === p.id}
              onClick={() => {
                setLoading(true);
                setPeriod(p.id);
              }}
              className={`mr-pill-tab ${period === p.id ? 'is-active' : ''}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mr-alert mr-alert--error" role="alert">
          {error}{' '}
          <button
            type="button"
            onClick={() => loadSummary(period)}
            className="inline-link-accent"
            style={{ background: 'none', border: 0, cursor: 'pointer', marginLeft: 8 }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Unified Metric Strip */}
      <div className="mr-metric-strip">
        <div className="mr-metric-cell">
          <p className="mr-metric-label">Visits Logged</p>
          <p className="mr-metric-value">{loading ? '—' : summary?.visitCount ?? 0}</p>
        </div>
        <div className="mr-metric-cell">
          <p className="mr-metric-label">Field-Reported Sales</p>
          <p className="mr-metric-value">{loading ? '—' : formatInr(summary?.salesTotal ?? 0)}</p>
        </div>
        <div className="mr-metric-cell">
          <p className="mr-metric-label">Collections</p>
          <p className="mr-metric-value">{loading ? '—' : formatInr(summary?.collectionsTotal ?? 0)}</p>
        </div>
      </div>

      {/* Compact Toolbar-Style Quick Actions */}
      <div className="mr-action-bar">
        <button
          type="button"
          onClick={() => onNavigate('log-visit')}
          className="mr-action-pill mr-action-pill--primary"
        >
          <CalendarCheckIcon style={{ width: 17, height: 17 }} />
          <span>Log Visit</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('record-activity')}
          className="mr-action-pill"
        >
          <ActivityIcon style={{ width: 17, height: 17 }} />
          <span>Sale / Collection</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('doctors', { openForm: true })}
          className="mr-action-pill"
        >
          <DoctorIcon style={{ width: 17, height: 17 }} />
          <span>Add Doctor</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('shops', { openForm: true })}
          className="mr-action-pill"
        >
          <ShopIcon style={{ width: 17, height: 17 }} />
          <span>Add Shop</span>
        </button>
      </div>

      {/* Inset Grouped Recent Activity */}
      <div>
        <div className="mr-page-header" style={{ marginBottom: 10 }}>
          <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700 }}>
            Recent Visits
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            style={{
              border: 0,
              background: 'transparent',
              padding: '4px 0',
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--color-navy-primary)',
              cursor: 'pointer',
            }}
          >
            View All &rarr;
          </button>
        </div>

        <div className="mr-grouped-list">
          {loading ? (
            <div className="mr-grouped-row">
              <span style={{ fontSize: 14, color: '#526277' }}>Loading recent visits...</span>
            </div>
          ) : !summary?.recentVisits?.length ? (
            <div className="mr-grouped-row">
              <span style={{ fontSize: 14, color: '#526277' }}>
                No visits recorded yet for this period.
              </span>
            </div>
          ) : (
            summary.recentVisits.map((v) => (
              <div key={v.id} className="mr-grouped-row">
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--color-text-heading)' }}>
                    {v.entityName}
                  </p>
                  <p style={{ marginTop: 2, fontSize: 13, color: '#526277' }}>
                    {v.entityType === 'DOCTOR' ? 'Doctor' : 'Medical Shop'}
                    {v.note ? ` · ${v.note}` : ''}
                  </p>
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#526277', fontVariantNumeric: 'tabular-nums' }}>
                  {v.visitDate}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
