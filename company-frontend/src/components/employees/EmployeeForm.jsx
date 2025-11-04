import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { FaPencilAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { addEmployee, getEmployee, updateEmployee } from "../../services/employeeService";
import { getDepartments } from "../../services/departmentService";
import "./EmployeeForm.css";

const EmployeeForm = () => {
  const [departments, setDepartments] = useState([]);
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dateOfBirth: "",
    age: "",
    salary: "",
    departmentID: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const depRes = await getDepartments();
        setDepartments(depRes.data);
        if (id) {
          const empRes = await getEmployee(id);
          setEmployee(empRes.data);
        }
      } catch (err) {
        console.error("Error loading data:", err);
        const msg = err?.response?.data?.message || "Error loading data";
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const validateForm = () => {
    const newErrors = {};
    if (!employee.firstName.trim()) newErrors.firstName = "First name is required";
    if (!employee.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!employee.email.trim()) newErrors.email = "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) {
      newErrors.email = "Email format is invalid";
    }
    if (!employee.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    if (!employee.salary) newErrors.salary = "Salary is required";
    if (!employee.departmentID) newErrors.departmentID = "Department is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "dateOfBirth") {
      const age = calculateAge(value);
      setEmployee({ ...employee, dateOfBirth: value, age });
      if (errors.dateOfBirth) setErrors({ ...errors, dateOfBirth: "" });
      return;
    }

    setEmployee({ ...employee, [name]: updatedValue });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      if (id) await updateEmployee(id, employee);
      else await addEmployee(employee);
      
      const msg = id ? "Employee updated successfully!" : "Employee added successfully!";
      toast.success(msg);
      navigate("/employees");
    } catch (err) {
      console.error("Error saving employee:", err);
      const msg = err?.response?.data?.message || "Error saving employee";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (loading && id) return (
    <div className="container">
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading employee...</p>
      </div>
    </div>
  );

  return (
    <div className="container">
      <div className="form-header">
        <div>
          <h2>{id ? <><FaPencilAlt /> Edit Employee</> : "Add Employee"}</h2>
          <p>{id ? "Update employee information" : "Add a new employee to the system"}</p>
        </div>
        <Link to="/employees" className="btn btn-secondary">
          ← Back
        </Link>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name *</label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="e.g., John"
                value={employee.firstName}
                onChange={handleChange}
                className={errors.firstName ? "error" : ""}
              />
              {errors.firstName && (
                <span className="error-message">{errors.firstName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last Name *</label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                placeholder="e.g., Doe"
                value={employee.lastName}
                onChange={handleChange}
                className={errors.lastName ? "error" : ""}
              />
              {errors.lastName && (
                <span className="error-message">{errors.lastName}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="e.g., john@example.com"
              value={employee.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dateOfBirth">Date of Birth *</label>
              <input
                id="dateOfBirth"
                type="date"
                name="dateOfBirth"
                value={employee.dateOfBirth?.split("T")[0] || ""}
                onChange={handleChange}
                className={errors.dateOfBirth ? "error" : ""}
              />
              {errors.dateOfBirth && (
                <span className="error-message">{errors.dateOfBirth}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                id="age"
                type="text"
                name="age"
                value={employee.age}
                readOnly
                placeholder="Auto-calculated"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="salary">Salary *</label>
              <input
                id="salary"
                type="number"
                name="salary"
                placeholder="e.g., 50000"
                value={employee.salary}
                onChange={handleChange}
                className={errors.salary ? "error" : ""}
              />
              {errors.salary && (
                <span className="error-message">{errors.salary}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="departmentID">Department *</label>
              <select
                id="departmentID"
                name="departmentID"
                value={employee.departmentID}
                onChange={handleChange}
                className={errors.departmentID ? "error" : ""}
              >
                <option value="">Select Department</option>
                {departments.map((dep) => (
                  <option key={dep.departmentID} value={dep.departmentID}>
                    {dep.departmentName}
                  </option>
                ))}
              </select>
              {errors.departmentID && (
                <span className="error-message">{errors.departmentID}</span>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : id ? "Update Employee" : "Create Employee"}
            </button>
            <Link to="/employees" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
