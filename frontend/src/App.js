import React, { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from './services/api';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('ASC');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);

  // ─── FETCH EMPLOYEES ───────────────────────────────────────────
  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getEmployees({
        search,
        sortBy,
        sortOrder,
        page,
        limit: 5,
      });
      setEmployees(res.data.data);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  }, [search, sortBy, sortOrder, page]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // ─── SORT ──────────────────────────────────────────────────────
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
  };

  // ─── CREATE / UPDATE ───────────────────────────────────────────
  const handleSubmit = async (formData) => {
    try {
      if (editData) {
        await updateEmployee(editData.employee_id, formData);
        toast.success('Employee updated successfully!');
        setEditData(null);
      } else {
        await createEmployee(formData);
        toast.success('Employee added successfully!');
      }
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  // ─── DELETE ────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await deleteEmployee(id);
      toast.success('Employee deleted successfully!');
      fetchEmployees();
    } catch {
      toast.error('Failed to delete employee');
    }
  };

  // ─── RENDER ────────────────────────────────────────────────────
  return (
    <div style={styles.app}>
      <Toaster position="top-right" />

      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Employee Management System</h1>
        <p style={styles.subtitle}>Manage your company employees</p>
      </div>

      {/* Form */}
      <EmployeeForm
        onSubmit={handleSubmit}
        editData={editData}
        onCancel={() => setEditData(null)}
      />

      {/* Search */}
      <div style={styles.searchWrapper}>
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="🔍 Search by name..."
          style={styles.search}
        />
        <span style={styles.total}>
          Total: {pagination.total || 0} employees
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <p style={styles.loading}>Loading...</p>
      ) : (
        <EmployeeTable
          employees={employees}
          onEdit={setEditData}
          onDelete={handleDelete}
          onSort={handleSort}
          sortBy={sortBy}
          sortOrder={sortOrder}
        />
      )}

      {/* Pagination */}
      <div style={styles.pagination}>
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1}
          style={styles.pageBtn}
        >
          ← Prev
        </button>
        <span style={styles.pageInfo}>
          Page {page} of {pagination.totalPages || 1}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= (pagination.totalPages || 1)}
          style={styles.pageBtn}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

const styles = {
  app: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '24px 20px',
    fontFamily: "'Segoe UI', sans-serif",
  },
  header: {
    marginBottom: 28,
    borderBottom: '2px solid #4F46E5',
    paddingBottom: 16,
  },
  title: {
    margin: 0,
    color: '#4F46E5',
    fontSize: 26,
    fontWeight: 700,
  },
  subtitle: {
    margin: '4px 0 0 0',
    color: '#64748b',
    fontSize: 14,
  },
  searchWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: '20px 0 12px 0',
  },
  search: {
    padding: '10px 16px',
    borderRadius: 6,
    border: '1px solid #cbd5e1',
    fontSize: 14,
    width: '60%',
    outline: 'none',
  },
  total: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: 600,
  },
  loading: {
    textAlign: 'center',
    padding: 40,
    color: '#64748b',
  },
  pagination: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginTop: 24,
  },
  pageBtn: {
    background: '#4F46E5',
    color: '#fff',
    border: 'none',
    padding: '8px 20px',
    borderRadius: 6,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 14,
  },
  pageInfo: {
    color: '#475569',
    fontSize: 14,
    fontWeight: 600,
  },
};

export default App;