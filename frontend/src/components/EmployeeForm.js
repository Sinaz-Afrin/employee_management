import React, { useState, useEffect } from 'react';

const initialState = {
  name: '',
  email: '',
  department: '',
  salary: '',
};

function EmployeeForm({ onSubmit, editData, onCancel }) {
  const [form, setForm] = useState(initialState);

  // If editData is passed, fill the form with existing data
  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name,
        email: editData.email,
        department: editData.department,
        salary: editData.salary,
      });
    } else {
      setForm(initialState);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>
        {editData ? '✏️ Edit Employee' : '➕ Add Employee'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Name</label>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter full name"
              style={styles.input}
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter email"
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Department</label>
            <input
              name="department"
              type="text"
              value={form.department}
              onChange={handleChange}
              required
              placeholder="e.g. Engineering"
              style={styles.input}
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Salary (₹)</label>
            <input
              name="salary"
              type="number"
              value={form.salary}
              onChange={handleChange}
              required
              placeholder="e.g. 50000"
              min="0"
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.buttons}>
          <button type="submit" style={styles.btnPrimary}>
            {editData ? 'Update Employee' : 'Add Employee'}
          </button>
          {editData && (
            <button
              type="button"
              onClick={onCancel}
              style={styles.btnSecondary}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: 24,
    marginBottom: 28,
  },
  heading: {
    margin: '0 0 20px 0',
    color: '#1e293b',
    fontSize: 18,
  },
  row: {
    display: 'flex',
    gap: 16,
    marginBottom: 16,
  },
  field: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: '#475569',
    marginBottom: 6,
  },
  input: {
    padding: '10px 12px',
    borderRadius: 6,
    border: '1px solid #cbd5e1',
    fontSize: 14,
    outline: 'none',
    color: '#1e293b',
  },
  buttons: {
    display: 'flex',
    gap: 10,
    marginTop: 8,
  },
  btnPrimary: {
    background: '#4F46E5',
    color: '#fff',
    border: 'none',
    padding: '10px 24px',
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
  btnSecondary: {
    background: '#64748b',
    color: '#fff',
    border: 'none',
    padding: '10px 24px',
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
};

export default EmployeeForm;