import React, { useEffect, useMemo, useState } from 'react';
import { generateRequestUuid } from '../../api/client';
import { mrApi } from '../../api/mrService';
import { formatInr } from '../../utils/formatters';

const todayIso = () => new Date().toISOString().slice(0, 10);

export function MrRecordActivity() {
  const [type, setType] = useState('SALE');
  const [activityDate, setActivityDate] = useState(todayIso());
  const [amount, setAmount] = useState('');
  const [entityType, setEntityType] = useState('');
  const [entitySearch, setEntitySearch] = useState('');
  const [entityId, setEntityId] = useState('');
  const [note, setNote] = useState('');
  const [requestUuid, setRequestUuid] = useState(() => generateRequestUuid());

  const [doctors, setDoctors] = useState([]);
  const [shops, setShops] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedRecord, setSavedRecord] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [docRes, shopRes] = await Promise.all([
          mrApi.listDoctors(),
          mrApi.listShops(),
        ]);
        if (!active) return;
        setDoctors(docRes.items || []);
        setShops(shopRes.items || []);
      } catch {
        // Optional entity list; keep form usable even if list fails
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const filteredEntities = useMemo(() => {
    if (!entityType) return [];
    const list = entityType === 'DOCTOR' ? doctors : shops;
    const q = entitySearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) =>
      `${item.name} ${item.area || item.location || ''}`.toLowerCase().includes(q)
    );
  }, [entityType, entitySearch, doctors, shops]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSavedRecord(null);

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setErrorMsg('Please enter a positive amount in INR.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await mrApi.createActivity({
        type,
        activityDate,
        amount: parsedAmount,
        entityType: entityId ? entityType : null,
        entityId: entityId || null,
        note,
        requestUuid,
      });
      setSavedRecord(created);
      setAmount('');
      setEntityId('');
      setNote('');
      setRequestUuid(generateRequestUuid());
    } catch (err) {
      // Preserve unsent form state and same requestUuid for explicit retry
      setErrorMsg(err?.message || 'Unable to record activity. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mr-main">
      <div className="mr-page-header">
        <h1 className="font-display mr-page-title">Record Sale / Collection</h1>
      </div>

      <div className="mr-alert mr-alert--info">
        These are <strong>field-reported activities</strong> for MR tracking—not official GST invoices or invoice payments.
      </div>

      {savedRecord && (
        <div className="mr-alert mr-alert--success" role="status">
          <strong>{savedRecord.type} recorded:</strong> {formatInr(savedRecord.amount)} on{' '}
          {savedRecord.activityDate}
          {savedRecord.entityName ? ` (${savedRecord.entityName})` : ''}.
        </div>
      )}

      {errorMsg && (
        <div className="mr-alert mr-alert--error" role="alert">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mr-card mr-form-stack">
        <div>
          <span className="mr-label">Activity Type</span>
          <div className="mr-pill-tabs" role="tablist" aria-label="Activity type">
            <button
              type="button"
              role="tab"
              aria-selected={type === 'SALE'}
              onClick={() => setType('SALE')}
              className={`mr-pill-tab ${type === 'SALE' ? 'is-active' : ''}`}
            >
              Sale
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={type === 'COLLECTION'}
              onClick={() => setType('COLLECTION')}
              className={`mr-pill-tab ${type === 'COLLECTION' ? 'is-active' : ''}`}
            >
              Collection
            </button>
          </div>
        </div>

        <div className="mr-form-row">
          <div>
            <label htmlFor="act-date" className="mr-label">Date</label>
            <input
              id="act-date"
              type="date"
              required
              value={activityDate}
              onChange={(e) => setActivityDate(e.target.value)}
              className="mr-input"
            />
          </div>

          <div>
            <label htmlFor="act-amount" className="mr-label">Amount (INR ₹)</label>
            <input
              id="act-amount"
              type="number"
              min="1"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g., 14500"
              className="mr-input"
            />
          </div>
        </div>

        <div className="mr-form-row">
          <div>
            <label htmlFor="act-entity-type" className="mr-label">
              Link Doctor or Shop (Optional)
            </label>
            <select
              id="act-entity-type"
              value={entityType}
              onChange={(e) => {
                setEntityType(e.target.value);
                setEntityId('');
                setEntitySearch('');
              }}
              className="mr-select"
            >
              <option value="">None</option>
              <option value="SHOP">Medical Shop</option>
              <option value="DOCTOR">Doctor</option>
            </select>
          </div>

          {entityType && (
            <div>
              <label htmlFor="act-entity-id" className="mr-label">
                Select {entityType === 'DOCTOR' ? 'Doctor' : 'Medical Shop'}
              </label>
              <input
                type="search"
                value={entitySearch}
                onChange={(e) => setEntitySearch(e.target.value)}
                placeholder="Filter list..."
                className="mr-input"
                style={{ marginBottom: 8 }}
              />
              <select
                id="act-entity-id"
                value={entityId}
                onChange={(e) => setEntityId(e.target.value)}
                className="mr-select"
              >
                <option value="">-- Optional Selection --</option>
                {filteredEntities.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.area || item.location})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="act-note" className="mr-label">Note (Optional)</label>
          <textarea
            id="act-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Order reference, payment mode note, or remarks..."
            className="mr-textarea"
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="submit"
            disabled={submitting}
            className="btn-riko btn-primary"
          >
            {submitting ? 'Saving...' : `Save ${type === 'SALE' ? 'Sale' : 'Collection'}`}
          </button>
        </div>
      </form>
    </div>
  );
}
