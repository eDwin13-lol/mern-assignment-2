import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Error!</h4>
        <p>{error}</p>
        <button className="btn btn-outline-danger" onClick={fetchUsers}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary">
          <i className="fas fa-users me-2"></i>
          Employee Dashboard
        </h2>
        <button className="btn btn-outline-primary" onClick={fetchUsers}>
          <i className="fas fa-sync-alt me-1"></i>
          Refresh
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">
            <i className="fas fa-table me-2"></i>
            Employee List ({users.length} employees)
          </h5>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">
                    <i className="fas fa-hashtag me-1"></i>
                    ID
                  </th>
                  <th scope="col">
                    <i className="fas fa-user me-1"></i>
                    Name
                  </th>
                  <th scope="col">
                    <i className="fas fa-envelope me-1"></i>
                    Email
                  </th>
                  <th scope="col">
                    <i className="fas fa-phone me-1"></i>
                    Phone
                  </th>
                  <th scope="col">
                    <i className="fas fa-building me-1"></i>
                    Company
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <span className="badge bg-secondary">{user.id}</span>
                    </td>
                    <td>
                      <strong>{user.name}</strong>
                      <br />
                      <small className="text-muted">@{user.username}</small>
                    </td>
                    <td>
                      <a href={`mailto:${user.email}`} className="text-decoration-none">
                        {user.email}
                      </a>
                    </td>
                    <td>
                      <a href={`tel:${user.phone}`} className="text-decoration-none">
                        {user.phone}
                      </a>
                    </td>
                    <td>
                      <strong>{user.company.name}</strong>
                      <br />
                      <small className="text-muted">{user.company.catchPhrase}</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Card View Alternative (Hidden by default) */}
      <div className="mt-4 d-none">
        <h3>Card View</h3>
        <div className="row">
          {users.map((user) => (
            <div key={user.id} className="col-md-6 col-lg-4 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-header bg-light">
                  <h6 className="mb-0">
                    <span className="badge bg-primary me-2">{user.id}</span>
                    {user.name}
                  </h6>
                </div>
                <div className="card-body">
                  <p className="card-text">
                    <strong>Email:</strong> {user.email}<br />
                    <strong>Phone:</strong> {user.phone}<br />
                    <strong>Company:</strong> {user.company.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;