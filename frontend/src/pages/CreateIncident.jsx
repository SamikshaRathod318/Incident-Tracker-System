import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIncident } from '../api';

const CreateIncident = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    service: '',
    severity: 'SEV3',
    status: 'OPEN',
    owner: '',
    summary: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      await createIncident(formData);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Create New Incident</h1>
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Cancel
        </button>
      </div>

      <div className="card">
        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Issue Title..."
              required
            />
          </div>

          <div className="form-group">
            <label>Service *</label>
            <input
              type="text"
              value={formData.service}
              onChange={(e) => handleChange('service', e.target.value)}
              placeholder="Select Service"
              required
            />
          </div>

          <div className="form-group">
            <label>Severity *</label>
            <div style={{ display: 'flex', gap: '15px' }}>
              {['SEV1', 'SEV2', 'SEV3', 'SEV4'].map(sev => (
                <label key={sev} className="checkbox-label">
                  <input
                    type="radio"
                    name="severity"
                    value={sev}
                    checked={formData.severity === sev}
                    onChange={(e) => handleChange('severity', e.target.value)}
                  />
                  {sev}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Status *</label>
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
            <label>Assigned To</label>
            <input
              type="text"
              value={formData.owner}
              onChange={(e) => handleChange('owner', e.target.value)}
              placeholder="Optional"
            />
          </div>

          <div className="form-group">
            <label>Summary</label>
            <textarea
              value={formData.summary}
              onChange={(e) => handleChange('summary', e.target.value)}
              placeholder="Describe the incident..."
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Create Incident</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateIncident;
