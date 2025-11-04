import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../../services/employeeService";
import { Link } from "react-router-dom";
import { FaUsers, FaPlus, FaSearch, FaPencilAlt, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import "./EmployeeList.css";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const res = await getEmployees();
      setEmployees(res.data);
      setError(null);
    } catch (err) {
      console.error("Error loading employees:", err);
      const msg = err?.response?.data?.message || "Failed to load employees";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = toast(
      ({ closeToast }) => (
        <div>
          <p style={{ marginBottom: "1rem" }}>Are you sure you want to delete this employee?</p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={async () => {
                closeToast();
                try {
                  await deleteEmployee(id);
                  toast.success("Employee deleted successfully!");
                  loadEmployees();
                } catch (err) {
                  console.error("Error deleting employee:", err);
                  const msg = err?.response?.data?.message || err?.message || "Error deleting employee";
                  toast.error(msg);
                }
              }}
              style={{
                backgroundColor: "#dc2626",
                color: "white",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "0.4rem",
                cursor: "pointer",
                fontWeight: "500"
              }}
            >
              Delete
            </button>
            <button
              onClick={closeToast}
              style={{
                backgroundColor: "#e5e7eb",
                color: "#1f2937",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "0.4rem",
                cursor: "pointer",
                fontWeight: "500"
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        autoClose: false,
        closeButton: false
      }
    );
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const filteredEmployees = employees.filter(emp =>
    emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.departmentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <h2><FaUsers /> Employees</h2>
          {/* <p>Manage company employees</p> */}
        </div>
        <Link to="/add-employee" className="btn btn-primary">
          <FaPlus /> Add Employee
        </Link>
      </div>

      <div className="search-bar">
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name or email"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading employees...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {!loading && !error && employees.length === 0 && (
        <div className="empty-state">
          <p><FaUsers /> No employees found</p>
          <Link to="/add-employee" className="btn btn-primary">
            Add your first employee
          </Link>
        </div>
      )}

      {!loading && !error && employees.length > 0 && (
        <>
          <div className="results-count">
            Showing {filteredEmployees.length} of {employees.length} employees
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Age</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr key={emp.employeeID}>
                    <td data-label="Name">
                      <span className="employee-name">
                        {emp.firstName} {emp.lastName}
                      </span>
                    </td>
                    <td data-label="Email">{emp.email}</td>
                    <td data-label="Department">
                      <span className="dept-badge">{emp.departmentName}</span>
                    </td>
                    <td data-label="Age">{emp.age}</td>
                    <td data-label="Salary">
                      <span className="salary">${emp.salary.toLocaleString()}</span>
                    </td>
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <Link
                          to={`/edit-employee/${emp.employeeID}`}
                          className="btn btn-sm btn-secondary"
                          title="Edit"
                        >
                          <FaPencilAlt /> Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(emp.employeeID)}
                          className="btn btn-sm btn-danger"
                          title="Delete"
                        >
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default EmployeeList;
