import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchIncidents } from '../api';

const IncidentList = () => {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  
  const [filters, setFilters] = useState({
    search: '',
    service: '',
    severity: '',
    status: '',
    sortBy: 'created_at',
    sortOrder: 'desc',
  });

  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters(prev => ({ ...prev, search: searchInput }));
    }, 500);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    loadIncidents();
  }, [filters, pagination.page]);

  const loadIncidents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchIncidents({ ...filters, page: pagination.page, limit: pagination.limit });
      setIncidents(data.data);
      setPagination(prev => ({ ...prev, ...data.pagination }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (column) => {
    setFilters(prev => ({
      ...prev,
      sortBy: column,
      sortOrder: prev.sortBy === column && prev.sortOrder === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const getSortIndicator = (column) => {
    if (filters.sortBy !== column) return ' ↕';
    return filters.sortOrder === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Incident Tracker</h1>
        <button className="btn btn-primary" onClick={() => navigate('/create')}>
          New Incident
        </button>
      </div>

      <div className="card">
        <div className="filters">
          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              placeholder="Search title or summary..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{ width: '250px' }}
            />
          </div>

          <div className="filter-group">
            <label>Service</label>
            <select value={filters.service} onChange={(e) => handleFilterChange('service', e.target.value)}>
              <option value="">All</option>
              <option value="Auth">Auth</option>
              <option value="Payments">Payments</option>
              <option value="Backend">Backend</option>
              <option value="Frontend">Frontend</option>
              <option value="Database">Database</option>
              <option value="API Gateway">API Gateway</option>
              <option value="Cache">Cache</option>
              <option value="Queue">Queue</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Severity</label>
            <select value={filters.severity} onChange={(e) => handleFilterChange('severity', e.target.value)}>
              <option value="">All</option>
              <option value="SEV1">SEV1</option>
              <option value="SEV2">SEV2</option>
              <option value="SEV3">SEV3</option>
              <option value="SEV4">SEV4</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Status</label>
            <select value={filters.status} onChange={(e) => handleFilterChange('status', e.target.value)}>
              <option value="">All</option>
              <option value="OPEN">OPEN</option>
              <option value="MITIGATED">MITIGATED</option>
              <option value="RESOLVED">RESOLVED</option>
            </select>
          </div>
        </div>

        {error && <div className="error">{error}</div>}

        {loading ? (
          <div className="loading">Loading incidents...</div>
        ) : (
          <>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th onClick={() => handleSort('title')}>Title{getSortIndicator('title')}</th>
                    <th onClick={() => handleSort('service')}>Service{getSortIndicator('service')}</th>
                    <th onClick={() => handleSort('severity')}>Severity{getSortIndicator('severity')}</th>
                    <th onClick={() => handleSort('status')}>Status{getSortIndicator('status')}</th>
                    <th onClick={() => handleSort('created_at')}>Created{getSortIndicator('created_at')}</th>
                    <th>Owner</th>
                  </tr>
                </thead>
                <tbody>
                  {incidents.map((incident) => (
                    <tr key={incident.id} onClick={() => navigate(`/incidents/${incident.id}`)} style={{ cursor: 'pointer' }}>
                      <td>{incident.title}</td>
                      <td>{incident.service}</td>
                      <td>
                        <span className={`badge badge-${incident.severity.toLowerCase()}`}>
                          {incident.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`badge badge-${incident.status.toLowerCase()}`}>
                          {incident.status}
                        </span>
                      </td>
                      <td>{new Date(incident.created_at).toLocaleDateString()}</td>
                      <td>{incident.owner || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page === 1}
              >
                Previous
              </button>
              <span>
                Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
              </span>
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page === pagination.totalPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default IncidentList;
