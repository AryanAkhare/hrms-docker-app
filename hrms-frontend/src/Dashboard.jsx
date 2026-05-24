import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from './api';

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Form state
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [email, setEmail] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchEmployees();
  }, [navigate]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await api.get('/employees');
      setEmployees(response.data);
      setError('');
    } catch (err) {
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        localStorage.removeItem('token');
        navigate('/login');
      } else {
        setError('Failed to fetch employees.');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    setAdding(true);
    try {
      const newEmp = { name, department, email };
      await api.post('/employees', newEmp);
      // Refresh list
      fetchEmployees();
      // Clear form
      setName('');
      setDepartment('');
      setEmail('');
    } catch (err) {
      setError('Failed to add employee.');
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="glass-header">
        <h1>HRMS Dashboard</h1>
        <button onClick={handleLogout} className="btn secondary-btn">Logout</button>
      </header>

      <main className="dashboard-content">
        {error && <div className="error-message">{error}</div>}

        <section className="glass-panel create-employee-section">
          <h2>Add New Employee</h2>
          <form onSubmit={handleAddEmployee} className="inline-form">
            <input 
              type="text" 
              placeholder="Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
            <input 
              type="text" 
              placeholder="Department" 
              value={department} 
              onChange={(e) => setDepartment(e.target.value)} 
              required 
            />
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
            <button type="submit" className="btn primary-btn" disabled={adding}>
              {adding ? 'Adding...' : 'Add'}
            </button>
          </form>
        </section>

        <section className="glass-panel employee-list-section">
          <h2>Employee Directory</h2>
          {loading ? (
            <p>Loading employees...</p>
          ) : (
            <div className="table-wrapper">
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map(emp => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{emp.name}</td>
                      <td>{emp.department}</td>
                      <td>{emp.email}</td>
                    </tr>
                  ))}
                  {employees.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center">No employees found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
