import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaChartBar, FaPlus, FaClipboardList, FaPencilAlt, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import { api } from "../../services/api";
import "./DepartmentList.css";

export default function DepartmentList() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/Departments");
      setDepartments(res.data);
      setError(null);
    } catch (error) {
      console.error("Error fetching departments:", error);
      const msg = error?.response?.data?.message || "Failed to load departments";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = toast(
      ({ closeToast }) => (
        <div>
          <p style={{ marginBottom: "1rem" }}>Are you sure you want to delete this department?</p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={async () => {
                closeToast();
                try {
                  await api.delete(`/Departments/${id}`);
                  toast.success("Department deleted successfully!");
                  fetchDepartments();
                } catch (err) {
                  console.error("Error deleting department:", err);
                  const msg = err?.response?.data?.message || err?.message || "Error deleting department";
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

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <h2><FaChartBar /> Departments</h2>
          {/* <p>Manage company departments</p> */}
        </div>
        <Link to="/add-department" className="btn btn-primary">
          <FaPlus /> Add Department
        </Link>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading departments...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {!loading && !error && departments.length === 0 && (
        <div className="empty-state">
          <p><FaClipboardList /> No departments found</p>
          <Link to="/add-department" className="btn btn-primary">
            Create your first department
          </Link>
        </div>
      )}

      {!loading && !error && departments.length > 0 && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d) => (
                <tr key={d.departmentID}>
                  <td data-label="Code">
                    <span className="badge">{d.departmentCode}</span>
                  </td>
                  <td data-label="Name">{d.departmentName}</td>
                  <td data-label="Actions">
                    <div className="action-buttons">
                      <Link
                        to={`/edit-department/${d.departmentID}`}
                        className="btn btn-sm btn-secondary"
                        title="Edit"
                      >
                        <FaPencilAlt /> Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(d.departmentID)}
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
      )}
    </div>
  );
}
