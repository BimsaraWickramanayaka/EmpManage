import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { FaPencilAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { api } from "../../services/api";
import "./DepartmentForm.css";

export default function DepartmentForm() {
  const [department, setDepartment] = useState({
    departmentCode: "",
    departmentName: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const fetchDepartment = async () => {
        try {
          setLoading(true);
          const res = await api.get(`/Departments/${id}`);
          setDepartment(res.data);
        } catch (error) {
          console.error("Error fetching department:", error);
          const msg = error?.response?.data?.message || "Error fetching department";
          toast.error(msg);
        } finally {
          setLoading(false);
        }
      };
      fetchDepartment();
    }
  }, [id]);

  const validateForm = () => {
    const newErrors = {};
    if (!department.departmentCode.trim()) {
      newErrors.departmentCode = "Department code is required";
    }
    if (!department.departmentName.trim()) {
      newErrors.departmentName = "Department name is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      if (id) {
        await api.put(`/Departments/${id}`, department);
        toast.success("Department updated successfully!");
      } else {
        await api.post("/Departments", department);
        toast.success("Department added successfully!");
      }
      setDepartment({ departmentCode: "", departmentName: "" });
      navigate("/");
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Error saving department";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (loading && id) return (
    <div className="container">
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading department...</p>
      </div>
    </div>
  );

  return (
    <div className="container">
      <div className="form-header">
        <div>
          <h2>{id ? <><FaPencilAlt /> Edit Department</> : "Add Department"}</h2>
          <p>{id ? "Update department information" : "Create a new department"}</p>
        </div>
        <Link to="/" className="btn btn-secondary">
          ← Back
        </Link>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="departmentCode">Department Code *</label>
            <input
              id="departmentCode"
              type="text"
              name="departmentCode"
              placeholder="e.g., DEPT001"
              value={department.departmentCode}
              onChange={handleChange}
              className={errors.departmentCode ? "error" : ""}
            />
            {errors.departmentCode && (
              <span className="error-message">{errors.departmentCode}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="departmentName">Department Name *</label>
            <input
              id="departmentName"
              type="text"
              name="departmentName"
              placeholder="e.g., Human Resources"
              value={department.departmentName}
              onChange={handleChange}
              className={errors.departmentName ? "error" : ""}
            />
            {errors.departmentName && (
              <span className="error-message">{errors.departmentName}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : id ? "Update Department" : "Create Department"}
            </button>
            <Link to="/" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
