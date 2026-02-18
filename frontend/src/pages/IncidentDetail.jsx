import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchIncident, updateIncident } from '../api';

const IncidentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    loadIncident();
  }, [id]);

  const loadIncident = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchIncident(id);
      setIncident(data);
      setFormData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      await updateIncident(id, formData);
      setEditing(false);
      loadIncident();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (loading) return <div className="container"><div className="loading">Loading incident...</div></div>;
  if (error && !incident) return <div className="container"><div className="error">{error}</div></div>;

  return (
    <div className="container">
      <div className="header">
        <h1>Incident Details</h1>
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Back to List
        </button>
      </div>

      <div className="card">
        {error && <div className="error">{error}</div>}

        {editing ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Service</label>
              <input
                type="text"
                value={formData.service}
                onChange={(e) => handleChange('service', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Severity</label>
              <select
                value={formData.severity}
                onChange={(e) => handleChange('severity', e.target.value)}
                required
              >
                <option value="SEV1">SEV1</option>
                <option value="SEV2">SEV2</option>
                <option value="SEV3">SEV3</option>
                <option value="SEV4">SEV4</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
                required
              >
                <option value="OPEN">OPEN</option>
                <option value="MITIGATED">MITIGATED</option>
                <option value="RESOLVED">RESOLVED</option>
              </select>
            </div>

            <div className="form-group">
              <label>Owner</label>
              <input
                type="text"
                value={formData.owner || ''}
                onChange={(e) => handleChange('owner', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Summary</label>
              <textarea
                value={formData.summary || ''}
                onChange={(e) => handleChange('summary', e.target.value)}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Save Changes</button>
              <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="detail-grid">
              <div className="detail-label">ID</div>
              <div>{incident.id}</div>

              <div className="detail-label">Title</div>
              <div>{incident.title}</div>

              <div className="detail-label">Service</div>
              <div>{incident.service}</div>

              <div className="detail-label">Severity</div>
              <div>
                <span className={`badge badge-${incident.severity.toLowerCase()}`}>
                  {incident.severity}
                </span>
              </div>

              <div className="detail-label">Status</div>
              <div>
                <span className={`badge badge-${incident.status.toLowerCase()}`}>
                  {incident.status}
                </span>
              </div>

              <div className="detail-label">Owner</div>
              <div>{incident.owner || '—'}</div>

              <div className="detail-label">Created At</div>
              <div>{new Date(incident.created_at).toLocaleString()}</div>

              <div className="detail-label">Updated At</div>
              <div>{new Date(incident.updated_at).toLocaleString()}</div>

              <div className="detail-label">Summary</div>
              <div>{incident.summary || '—'}</div>
            </div>

            <button className="btn btn-primary" onClick={() => setEditing(true)}>
              Edit Incident
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default IncidentDetail;
