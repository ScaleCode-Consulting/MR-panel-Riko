import React, { useCallback, useEffect, useState } from 'react';
import { mrApi } from '../../api/mrService';

const EMPTY_FORM = { name: '', location: '', gstin: '' };
const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export function MrShops({ initialOpenForm = false }) {
  const [shops, setShops] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(initialOpenForm);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadShops = useCallback(async (query) => {
    setLoading(true);
    setError('');
    try {
      const res = await mrApi.listShops({ search: query });
      setShops(res.items || []);
    } catch (err) {
      setError(err?.message || 'Unable to load medical shops.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await mrApi.listShops({ search });
        if (active) {
          setShops(res.items || []);
          setError('');
        }
      } catch (err) {
        if (active) setError(err?.message || 'Unable to load medical shops.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [search]);

  const startAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setSuccessMsg('');
    setShowForm(true);
  };

  const startEdit = (shop) => {
    setEditingId(shop.id);
    setForm({
      name: shop.name,
      location: shop.location,
      gstin: shop.gstin || '',
    });
    setFormError('');
    setSuccessMsg('');
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    setFormError('');
    setSuccessMsg('');

    const normalizedGstin = form.gstin.trim().toUpperCase();
    if (normalizedGstin && !GSTIN_REGEX.test(normalizedGstin)) {
      setFormError('GSTIN must be a valid 15-character alphanumeric code (e.g., 19AABCS1429B1Z5).');
      return;
    }

    setSaving(true);
    try {
      const payload = { ...form, gstin: normalizedGstin };
      if (editingId) {
        await mrApi.updateShop(editingId, payload);
        setSuccessMsg('Medical shop record updated.');
      } else {
        await mrApi.createShop(payload);
        setSuccessMsg('Medical shop added to your permitted list.');
      }
      setShowForm(false);
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadShops(search);
    } catch (err) {
      setFormError(err?.message || 'Unable to save medical shop.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mr-main">
      <div className="mr-page-header">
        <h1 className="font-display mr-page-title">Medical Shops</h1>
        <button
          type="button"
          onClick={showForm ? () => setShowForm(false) : startAdd}
          className="btn-riko btn-primary mr-btn-sm"
        >
          {showForm ? 'Close' : 'Add Shop'}
        </button>
      </div>

      {successMsg && (
        <div className="mr-alert mr-alert--success" role="status">
          {successMsg}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSave} className="mr-card mr-form-stack">
          <h2 className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>
            {editingId ? 'Edit Medical Shop' : 'Add New Medical Shop'}
          </h2>

          {formError && (
            <div className="mr-alert mr-alert--error" role="alert">
              {formError}
            </div>
          )}

          <div className="mr-form-row">
            <div>
              <label htmlFor="shop-name" className="mr-label">Shop Name</label>
              <input
                id="shop-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Sebayan Medical Hall"
                className="mr-input"
              />
            </div>
            <div>
              <label htmlFor="shop-loc" className="mr-label">Location</label>
              <input
                id="shop-loc"
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g., Balichak, Paschim Medinipur"
                className="mr-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="shop-gstin" className="mr-label">
              GSTIN (Optional)
            </label>
            <input
              id="shop-gstin"
              type="text"
              maxLength={15}
              value={form.gstin}
              onChange={(e) =>
                setForm({ ...form, gstin: e.target.value.toUpperCase() })
              }
              placeholder="e.g., 19AABCS1429B1Z5"
              className="mr-input"
            />
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="submit" disabled={saving} className="btn-riko btn-primary mr-btn-sm">
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Save Shop'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-riko btn-secondary-light mr-btn-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div>
        <input
          id="shop-search"
          type="search"
          aria-label="Search Medical Shops"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search medical shops by name, location, or GSTIN..."
          className="mr-input"
          style={{ backgroundColor: '#ffffff' }}
        />

        {error && (
          <div className="mr-alert mr-alert--error" role="alert" style={{ marginTop: 12 }}>
            {error}
          </div>
        )}

        <div className="mr-grouped-list" style={{ marginTop: 12 }}>
          {loading ? (
            <div className="mr-grouped-row">
              <span style={{ fontSize: 14, color: '#526277' }}>Loading medical shops...</span>
            </div>
          ) : shops.length === 0 ? (
            <div className="mr-grouped-row">
              <span style={{ fontSize: 14, color: '#526277' }}>
                No medical shops found matching your search.
              </span>
            </div>
          ) : (
            shops.map((shop) => (
              <div key={shop.id} className="mr-grouped-row">
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--color-text-heading)' }}>
                    {shop.name}
                  </p>
                  <p style={{ marginTop: 2, fontSize: 13, color: '#526277' }}>
                    {shop.location}
                    {shop.gstin ? ` · GSTIN ${shop.gstin}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startEdit(shop)}
                  style={{
                    border: 0,
                    background: 'transparent',
                    minHeight: 40,
                    padding: '6px 10px',
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--color-navy-primary)',
                    cursor: 'pointer',
                  }}
                >
                  Edit
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
