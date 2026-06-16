import React from 'react';

function EmployeeTable({ employees, onEdit, onDelete, onSort, sortBy, sortOrder }) {
  const SortButton = ({ field }) => (
    <button onClick={() => onSort(field)} style={styles.sortBtn}>
      {sortBy === field ? (sortOrder === 'ASC' ? '▲' : '▼') : '↕'}
    </button>
  );

  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>
              Name <SortButton field="name" />
            </th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Department</th>
            <th style={styles.th}>
              Salary <SortButton field="salary" />
            </th>
            <th style={styles.th}>Created Date</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="7" style={styles.empty}>
                No employees found
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp.employee_id} style={styles.row}>
                <td style={styles.td}>{emp.employee_id}</td>
                <td style={styles.td}>{emp.name}</td>
                <td style={styles.td}>{emp.email}</td>
                <td style={styles.td}>{emp.department}</td>
                <td style={styles.td}>
                  ₹{Number(emp.salary).toLocaleString('en-IN')}
                </td>
                <td style={styles.td}>
                  {new Date(emp.created_date).toLocaleDateString('en-IN')}
                </td>
                <td style={styles.td}>
                  <button
                    onClick={() => onEdit(emp)}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(emp.employee_id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  wrapper: {
    overflowX: 'auto',
    borderRadius: 10,
    border: '1px solid #e2e8f0',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 14,
  },
  th: {
    background: '#4F46E5',
    color: '#fff',
    padding: '12px 16px',
    textAlign: 'left',
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '12px 16px',
    borderBottom: '1px solid #e2e8f0',
    color: '#1e293b',
  },
  row: {
    background: '#fff',
  },
  empty: {
    padding: 32,
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 15,
  },
  sortBtn: {
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    fontSize: 13,
    marginLeft: 4,
    padding: 0,
  },
  editBtn: {
    background: '#F59E0B',
    color: '#fff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: 5,
    cursor: 'pointer',
    fontWeight: 600,
    marginRight: 6,
    fontSize: 13,
  },
  deleteBtn: {
    background: '#EF4444',
    color: '#fff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: 5,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 13,
  },
};

export default EmployeeTable;