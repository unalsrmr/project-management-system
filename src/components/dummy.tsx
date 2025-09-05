import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const [showPopupDelete, setShowPopupDelete] = useState(false);
  const deleteBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!employee) return;
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:9090/api/employees/${employee?.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(employee),
    });

    const response = await fetch("http://localhost:9090/api/employees", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      console.error("Failed to fetch employees:", response.status);
      return;
    }

    const data = await response.json();
    setEmployees(data);
    setShowUpdate(false);
    navigate("/employees");
  };

  const navigate = useNavigate();
  
  const handleUpdate = async () => {
    setShowPopup(false);
    setShowUpdate(true);
  }
  
  const handleBack = () => {
    setShowPopup(false);
    setShowUpdate(false);
    setShowPopupDelete(false);
  }
  
  const handleBack1 = () => {
    setShowPopup(true);
    setShowUpdate(false);
  }
  
  const confirmDelete = async () => {
    const token = localStorage.getItem("token");
    if (!employee) return;
    await fetch(`http://localhost:9090/api/employees/${employee.id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}`, }
    });
    const response = await fetch("http://localhost:9090/api/employees",
      { headers: { Authorization: `Bearer ${token}`, } }
    );
    const data = await response.json();
    setEmployees(data);

    setShowPopup(false);
    setShowPopupDelete(false);
    navigate("/employees");
  };
  
  const handleDeleteClick = () => {
    setShowPopupDelete(prev => !prev);
  };
  
  const handleRowClick = (id: number) => {
    const token = localStorage.getItem("token");
    fetch(`http://localhost:9090/api/employees/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then(response => response.json())
      .then(data => setEmployee(data))
    setShowPopup(true);
  }
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:9090/api/employees", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => response.json())
      .then((data) => setEmployees(data))
  }, []);

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-xl-8">
          <h2 className="text-center mb-4" style={{ color: "rgba(20, 139, 198, 1)" }}>
            Employees
          </h2>
          
          <div className="table-responsive">
            <table className="table table-hover table-sm">
              <thead className="table-primary">
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Position</th>
                  <th scope="col">Role</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr 
                    key={emp.id} 
                    style={{ cursor: "pointer" }} 
                    onClick={() => handleRowClick(emp.id)}
                    className="align-middle"
                  >
                    <td><strong>{emp.name}</strong></td>
                    <td>{emp.email}</td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {emp.position}
                      </span>
                    </td>
                    <td>
                      <span className="badge bg-secondary">
                        {emp.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Popup */}
      {showPopup && employee && (
        <div
          className="popup-overlay"
          onClick={handleBack}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}>
          <div
            className="popup-content bg-white rounded shadow p-4"
            onClick={(e) => e.stopPropagation()}
            style={{ minWidth: "400px", maxWidth: "500px", width: "90vw" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>
                <span style={{ color: "rgba(0, 128, 128, 0.8)" }}>
                  {employee.name}
                </span> Details
              </h4>
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={handleBack}
              >
                ✕
              </button>
            </div>

            <div className="row">
              <div className="col-12">
                <div className="card border-0">
                  <div className="card-body p-0">
                    <div className="mb-2">
                      <small className="text-muted">Name</small>
                      <div className="fw-bold">{employee.name}</div>
                    </div>
                    <div className="mb-2">
                      <small className="text-muted">Email</small>
                      <div>{employee.email}</div>
                    </div>
                    <div className="mb-2">
                      <small className="text-muted">Position</small>
                      <div>
                        <span className="badge bg-info text-dark">
                          {employee.position}
                        </span>
                      </div>
                    </div>
                    <div className="mb-3">
                      <small className="text-muted">Role</small>
                      <div>
                        <span className="badge bg-secondary">
                          {employee.role}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 position-relative">
              <button 
                type="button" 
                className="btn btn-primary btn-sm" 
                onClick={handleUpdate}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                ref={deleteBtnRef}
                onClick={handleDeleteClick}
              >
                Delete
              </button>
            </div>

            {showPopupDelete && (
              <div
                className="delete-popup shadow rounded bg-white p-3 border"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  minWidth: "250px",
                  zIndex: 1100
                }}
              >
                <p className="mb-3 fw-bold">Are you sure you want to delete this employee?</p>
                <div className="d-flex justify-content-end gap-2">
                  <button 
                    className="btn btn-sm btn-outline-secondary" 
                    onClick={() => setShowPopupDelete(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    className="btn btn-sm btn-danger" 
                    onClick={confirmDelete}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Update Form Popup */}
      {showUpdate && (
        <div
          className="popup-overlay"
          onClick={handleBack}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "10px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              width: "90vw",
              maxWidth: "600px",
              maxHeight: "90vh",
              overflow: "auto"
            }}>
            
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4>Edit Employee</h4>
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={handleBack}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      className="form-control"
                      type="text"
                      value={employee?.name || ''}
                      onChange={handleChange}
                      name="name"
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      className="form-control"
                      type="email"
                      name="email"
                      value={employee?.email || ''}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                      className="form-control"
                      name="username"
                      type="text"
                      onChange={handleChange}
                      value={employee?.username || ''}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      className="form-control"
                      name="password"
                      value={employee?.password || ''}
                      onChange={handleChange}
                      type="password"
                    />
                  </div>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Role</label>
                    <select
                      className="form-select"
                      name="role"
                      value={employee?.role || ''}
                      onChange={(e) => setEmployee({...employee!, role: e.target.value})}
                      required
                    >
                      <option value="">Select Role</option>
                      <option value="USER">USER</option>
                      <option value="ADMIN">ADMIN</option>
                      <option value="MANAGER">MANAGER</option>
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Position</label>
                    <input
                      className="form-control"
                      name="position"
                      value={employee?.position || ''}
                      onChange={handleChange}
                      type="text"
                      required
                    />
                  </div>
                </div>
              </div>
              
              <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleBack1}
                >
                  Back
                </button>
                <button type="submit" className="btn btn-primary">
                  Update Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;