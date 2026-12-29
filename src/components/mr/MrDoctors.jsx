import React, { useCallback, useEffect, useState } from 'react';
import { mrApi } from '../../api/mrService';

const EMPTY_FORM = { name: '', qualification: '', area: '', specialty: '' };

export function MrDoctors({ initialOpenForm = false }) {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(initialOpenForm);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadDoctors = useCallback(async (query) => {
    setLoading(true);
    setError('');
    try {
      const res = await mrApi.listDoctors({ search: query });
      setDoctors(res.items || []);
    } catch (err) {
      setError(err?.message || 'Unable to load doctors.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await mrApi.listDoctors({ search });
        if (active) {
          setDoctors(res.items || []);
          setError('');
        }
      } catch (err) {
        if (active) setError(err?.message || 'Unable to load doctors.');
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

  const startEdit = (doc) => {
    setEditingId(doc.id);
    setForm({
      name: doc.name,
      qualification: doc.qualification,
      area: doc.area,
      specialty: doc.specialty,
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
    setSaving(true);

    try {
      if (editingId) {
        await mrApi.updateDoctor(editingId, form);
        setSuccessMsg('Doctor record updated.');
      } else {
        await mrApi.createDoctor(form);
        setSuccessMsg('Doctor added to your permitted list.');
      }
      setShowForm(false);
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadDoctors(search);
    } catch (err) {
      setFormError(err?.message || 'Unable to save doctor.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mr-main">
      <div className="mr-page-header">
        <h1 className="font-display mr-page-title">Doctors</h1>
        <button
          type="button"
          onClick={showForm ? () => setShowForm(false) : startAdd}
          className="btn-riko btn-primary mr-btn-sm"
        >
          {showForm ? 'Close' : 'Add Doctor'}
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
            {editingId ? 'Edit Doctor' : 'Add New Doctor'}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--color-text-body)' }}>
            Professional contact details only — do not enter patient records.
          </p>

          {formError && (
            <div className="mr-alert mr-alert--error" role="alert">
              {formError}
            </div>
          )}

          <div className="mr-form-row">
            <div>
              <label htmlFor="doc-name" className="mr-label">Doctor Name</label>
              <input
                id="doc-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Dr. Anirban Sen"
                className="mr-input"
              />
            </div>
            <div>
              <label htmlFor="doc-qual" className="mr-label">Qualification</label>
              <input
                id="doc-qual"
                type="text"
                required
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                placeholder="e.g., MBBS, MD"
                className="mr-input"
              />
            </div>
          </div>

          <div className="mr-form-row">
            <div>
              <label htmlFor="doc-area" className="mr-label">Area / Locality</label>
              <input
                id="doc-area"
                type="text"
                required
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                placeholder="e.g., Kharagpur Town"
                className="mr-input"
              />
            </div>
            <div>
              <label htmlFor="doc-spec" className="mr-label">Specialty</label>
              <input
                id="doc-spec"
                type="text"
                required
                value={form.specialty}
                onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                placeholder="e.g., General Medicine"
                className="mr-input"
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="submit" disabled={saving} className="btn-riko btn-primary mr-btn-sm">
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Save Doctor'}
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
          id="doc-search"
          type="search"
          aria-label="Search Doctors"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search doctors by name, area, or specialty..."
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
              <span style={{ fontSize: 14, color: '#526277' }}>Loading doctors...</span>
            </div>
          ) : doctors.length === 0 ? (
            <div className="mr-grouped-row">
              <span style={{ fontSize: 14, color: '#526277' }}>
                No doctors found matching your search.
              </span>
            </div>
          ) : (
            doctors.map((doc) => (
              <div key={doc.id} className="mr-grouped-row">
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--color-text-heading)' }}>
                    {doc.name}
                  </p>
                  <p style={{ marginTop: 2, fontSize: 13, color: '#526277' }}>
                    {doc.qualification} &middot; {doc.specialty} &middot; {doc.area}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startEdit(doc)}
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
