import React, { useEffect, useMemo, useState } from 'react';
import { generateRequestUuid } from '../../api/client';
import { mrApi } from '../../api/mrService';

const todayIso = () => new Date().toISOString().slice(0, 10);

export function MrLogVisit({ onVisitSaved }) {
  const [entityType, setEntityType] = useState('DOCTOR');
  const [entitySearch, setEntitySearch] = useState('');
  const [entityId, setEntityId] = useState('');
  const [visitDate, setVisitDate] = useState(todayIso());
  const [note, setNote] = useState('');
  const [requestUuid, setRequestUuid] = useState(() => generateRequestUuid());

  const [doctors, setDoctors] = useState([]);
  const [shops, setShops] = useState([]);
  const [loadingEntities, setLoadingEntities] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedVisit, setSavedVisit] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoadingEntities(true);
      try {
        const [docRes, shopRes] = await Promise.all([
          mrApi.listDoctors(),
          mrApi.listShops(),
        ]);
        if (!active) return;
        setDoctors(docRes.items || []);
        setShops(shopRes.items || []);
      } catch (err) {
        if (active) setErrorMsg(err?.message || 'Unable to load doctors and shops.');
      } finally {
        if (active) setLoadingEntities(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const filteredEntities = useMemo(() => {
    const q = entitySearch.trim().toLowerCase();
    const list = entityType === 'DOCTOR' ? doctors : shops;
    if (!q) return list;
    return list.filter((item) =>
      `${item.name} ${item.area || item.location || ''}`.toLowerCase().includes(q)
    );
  }, [entityType, entitySearch, doctors, shops]);

  const handleTypeSwitch = (nextType) => {
    setEntityType(nextType);
    setEntityId('');
    setEntitySearch('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSavedVisit(null);

    if (!entityId) {
      setErrorMsg(`Please select a ${entityType === 'DOCTOR' ? 'doctor' : 'medical shop'}.`);
      return;
    }

    setSubmitting(true);
    try {
      const created = await mrApi.createVisit({
        entityType,
        entityId,
        visitDate,
        note,
        requestUuid,
      });
      setSavedVisit(created);
      setEntityId('');
      setNote('');
      setRequestUuid(generateRequestUuid());
      if (typeof onVisitSaved === 'function') onVisitSaved(created);
    } catch (err) {
      // Keep unsent form state and same requestUuid for explicit user retry
      setErrorMsg(err?.message || 'Unable to log visit. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mr-main">
      <div className="mr-page-header">
        <h1 className="font-display mr-page-title">Log Visit</h1>
      </div>

      {savedVisit && (
        <div className="mr-alert mr-alert--success" role="status">
          <strong>Visit saved:</strong> {savedVisit.entityName} ({savedVisit.visitDate}).
        </div>
      )}

      {errorMsg && (
        <div className="mr-alert mr-alert--error" role="alert">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mr-card mr-form-stack">
        <div>
          <span className="mr-label">Visit Target (Select Doctor OR Medical Shop)</span>
          <div className="mr-pill-tabs" role="tablist" aria-label="Visit entity type">
            <button
              type="button"
              role="tab"
              aria-selected={entityType === 'DOCTOR'}
              onClick={() => handleTypeSwitch('DOCTOR')}
              className={`mr-pill-tab ${entityType === 'DOCTOR' ? 'is-active' : ''}`}
            >
              Doctor
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={entityType === 'SHOP'}
              onClick={() => handleTypeSwitch('SHOP')}
              className={`mr-pill-tab ${entityType === 'SHOP' ? 'is-active' : ''}`}
            >
              Medical Shop
            </button>
          </div>
        </div>

        <div className="mr-form-row">
          <div>
            <label htmlFor="visit-search" className="mr-label">
              Filter {entityType === 'DOCTOR' ? 'Doctors' : 'Medical Shops'}
            </label>
            <input
              id="visit-search"
              type="search"
              value={entitySearch}
              onChange={(e) => setEntitySearch(e.target.value)}
              placeholder="Type name or area to filter..."
              className="mr-input"
            />
          </div>

          <div>
            <label htmlFor="visit-entity" className="mr-label">
              Select {entityType === 'DOCTOR' ? 'Doctor' : 'Medical Shop'}
            </label>
            <select
              id="visit-entity"
              required
              disabled={loadingEntities}
              value={entityId}
              onChange={(e) => setEntityId(e.target.value)}
              className="mr-select"
            >
              <option value="">
                {loadingEntities
                  ? 'Loading...'
                  : `-- Choose ${entityType === 'DOCTOR' ? 'Doctor' : 'Medical Shop'} --`}
              </option>
              {filteredEntities.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.area || item.location})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="visit-date" className="mr-label">
            Visit Date
          </label>
          <input
            id="visit-date"
            type="date"
            required
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
            className="mr-input"
          />
        </div>

        <div>
          <label htmlFor="visit-note" className="mr-label">
            Visit Note (Optional)
          </label>
          <textarea
            id="visit-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Key discussion points, sample feedback, or follow-up notes..."
            className="mr-textarea"
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="submit"
            disabled={submitting || loadingEntities}
            className="btn-riko btn-primary"
          >
            {submitting ? 'Saving Visit...' : 'Save Visit'}
          </button>
        </div>
      </form>
    </div>
  );
}
