import React, { useEffect, useState } from 'react';
import { mrApi } from '../../api/mrService';
import { formatInr } from '../../utils/formatters';

function formatTimestamp(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function MrActivityHistory() {
  const [tab, setTab] = useState('visits');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [activityType, setActivityType] = useState('ALL');
  const [page, setPage] = useState(1);

  const [data, setData] = useState({ items: [], total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res =
          tab === 'visits'
            ? await mrApi.listVisits({ fromDate, toDate, page, pageSize: 6 })
            : await mrApi.listActivities({
                type: activityType,
                fromDate,
                toDate,
                page,
                pageSize: 6,
              });
        if (active) {
          setData(res);
          setError('');
        }
      } catch (err) {
        if (active) setError(err?.message || 'Unable to load activity history.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [tab, fromDate, toDate, activityType, page]);

  const handleTabChange = (nextTab) => {
    setTab(nextTab);
    setPage(1);
  };

  return (
    <div className="mr-main">
      <div className="mr-page-header">
        <h1 className="font-display mr-page-title">Activity History</h1>

        <div className="mr-pill-tabs" role="tablist" aria-label="History tabs">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'visits'}
            onClick={() => handleTabChange('visits')}
            className={`mr-pill-tab ${tab === 'visits' ? 'is-active' : ''}`}
          >
            Visits
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'activities'}
            onClick={() => handleTabChange('activities')}
            className={`mr-pill-tab ${tab === 'activities' ? 'is-active' : ''}`}
          >
            Sales &amp; Collections
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mr-card">
        <div className="mr-form-row">
          <div>
            <label htmlFor="hist-from" className="mr-label">From Date</label>
            <input
              id="hist-from"
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setPage(1);
              }}
              className="mr-input"
            />
          </div>
          <div>
            <label htmlFor="hist-to" className="mr-label">To Date</label>
            <input
              id="hist-to"
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setPage(1);
              }}
              className="mr-input"
            />
          </div>
        </div>

        {tab === 'activities' && (
          <div style={{ marginTop: 14 }}>
            <span className="mr-label">Filter Type</span>
            <div className="mr-pill-tabs">
              {['ALL', 'SALE', 'COLLECTION'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setActivityType(t);
                    setPage(1);
                  }}
                  className={`mr-pill-tab ${activityType === t ? 'is-active' : ''}`}
                >
                  {t === 'ALL' ? 'All' : t === 'SALE' ? 'Sales' : 'Collections'}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mr-alert mr-alert--error" role="alert">
          {error}
        </div>
      )}

      <div>
        <div className="mr-grouped-list">
          {loading ? (
            <div className="mr-grouped-row">
              <span style={{ fontSize: 14, color: '#526277' }}>Loading history...</span>
            </div>
          ) : data.items.length === 0 ? (
            <div className="mr-grouped-row">
              <span style={{ fontSize: 14, color: '#526277' }}>
                No records found for the selected filters.
              </span>
            </div>
          ) : tab === 'visits' ? (
            data.items.map((v) => (
              <div key={v.id} className="mr-grouped-row">
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--color-text-heading)' }}>
                    {v.entityName}
                  </p>
                  <p style={{ marginTop: 2, fontSize: 13, color: '#526277' }}>
                    {v.entityType === 'DOCTOR' ? 'Doctor' : 'Medical Shop'}
                    {v.entitySub ? ` · ${v.entitySub}` : ''}
                  </p>
                  {v.note && (
                    <p style={{ marginTop: 4, fontSize: 13, color: '#526277' }}>{v.note}</p>
                  )}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-text-heading)', fontVariantNumeric: 'tabular-nums' }}>
                    {v.visitDate}
                  </p>
                  <p style={{ fontSize: 12, color: '#526277' }}>
                    {formatTimestamp(v.createdAt)}
                  </p>
                </div>
              </div>
            ))
          ) : (
            data.items.map((a) => (
              <div key={a.id} className="mr-grouped-row">
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--color-text-heading)', fontVariantNumeric: 'tabular-nums' }}>
                    {formatInr(a.amount)} &middot;{' '}
                    <span style={{ color: a.type === 'SALE' ? 'var(--color-navy-primary)' : 'var(--color-gold-accessible)' }}>
                      {a.type === 'SALE' ? 'Sale' : 'Collection'}
                    </span>
                  </p>
                  {a.entityName && (
                    <p style={{ marginTop: 2, fontSize: 13, color: '#526277' }}>{a.entityName}</p>
                  )}
                  {a.note && (
                    <p style={{ marginTop: 2, fontSize: 13, color: '#526277' }}>{a.note}</p>
                  )}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-text-heading)', fontVariantNumeric: 'tabular-nums' }}>
                    {a.activityDate}
                  </p>
                  <p style={{ fontSize: 12, color: '#526277' }}>
                    {formatTimestamp(a.createdAt)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mr-pagination">
          <span style={{ fontSize: 13, color: '#526277' }}>
            Page {data.page} of {data.totalPages} ({data.total} total)
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="btn-riko btn-secondary-light mr-btn-sm"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= data.totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="btn-riko btn-secondary-light mr-btn-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
