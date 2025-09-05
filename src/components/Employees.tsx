import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; 
type EmployeeProps={
  role:string|null;
}
function Employees({role}:EmployeeProps) {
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

    const res1 = await fetch(`http://localhost:9090/api/employees/${employee?.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(employee),
    });
    if(!res1.ok){
                  toast.error("You don't have authority!", {
                      position: "top-right",
                      autoClose: 3000,
                  });
    }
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
    const res1 = await fetch(`http://localhost:9090/api/employees/${employee.id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}`, }
    });
    const response = await fetch("http://localhost:9090/api/employees",
      { headers: { Authorization: `Bearer ${token}`, } }
    );
    if(!res1.ok){
                  toast.error("You don't have authority!", {
                      position: "top-right",
                      autoClose: 3000,
                  });
    }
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
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <h2 style={{ textAlign: "center", color: "rgba(20, 139, 198, 1)" }}>Employees</h2>
      <table className="table table-hover" style={{ margin: "0 auto", maxWidth: "800px", width: "100%" }}>
        <thead className="table-primary">
          <tr>
            <th>#</th>
            <th scope="row">Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Role</th>
          </tr>

        </thead>
        <tbody>
          {employees.map((emp,index) => (
            <tr key={emp.id} style={{ cursor: "pointer" }} onClick={() => handleRowClick(emp.id)} >
              <td>{index+1}</td>
              <td><strong>{emp.name}</strong></td>
              <td>{emp.email}</td>
              <td>{emp.position}</td>
              <td>{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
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
            background: "rgba(0,0,0,0.3)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}>
          <div
            className="popup-content bg-white rounded shadow p-4"
            onClick={(e) => e.stopPropagation()}
            style={{ minWidth: "400px", maxWidth: "650px" }}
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

            <div className="col">
              <div className="card-body">
                <div className="mb-2">
                  <small className="text-dark">Name</small>
                  <div className="fw-bold">{employee.name}</div>
                </div>
                <div className="mb-2">
                  <small className="text-dark">Email</small>
                  <div>{employee.email}</div>
                </div>
                <div className="mb-2">
                  <small className="text-dark">Position</small>
                  <div>
                    <span className="badge text-dark">
                      {employee.position}
                    </span>
                  </div>
                </div>
                <div className="mb-3">
                  <small className="text-dark">Role</small>
                  <div>
                    <span className="badge text-dark">
                      {employee.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {role != "ROLE_USER" && role != "ROLE_PROJECT_MANAGER" && role != "ROLE_TEAM_LEADER" && <div className="d-flex justify-content gap-3 position-relative">
              <button type="submit" className="btn btn-primary" onClick={() => handleUpdate()}>Update</button>
              <button
                className="btn btn-danger"
                ref={deleteBtnRef}
                onClick={handleDeleteClick}
              >
                Delete
              </button>
            </div>}
            {showPopupDelete && role != "ROLE_USER" && role != "ROLE_PROJECT_MANAGER" && role != "ROLE_TEAM_LEADER" && (
              <div
                className="delete-popup shadow rounded bg-white p-3"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  marginTop: "8px",
                  minWidth: "200px",
                  zIndex: 1100
                }}
              >
                <p className="mb-2">Are you sure?</p>
                {role != "ROLE_USER" && role != "ROLE_PROJECT_MANAGER" && role != "ROLE_TEAM_LEADER" && <div className="d-flex justify-content-end gap-2">
                  <button className="btn btn-sm btn-secondary" onClick={() => setShowPopupDelete(false)}>No</button>
                  <button className="btn btn-sm btn-danger" onClick={confirmDelete}>Yes</button>
                </div>}
              </div>
            )}
          </div>

        </div>
      )}
      {showUpdate && role != "ROLE_USER" && role != "ROLE_PROJECT_MANAGER" && role != "ROLE_TEAM_LEADER" && (
        <div
          className="popup-overlay"
          onClick={handleBack}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.3)",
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
            <form
              style={{ minWidth: "650px", maxWidth: "650px" }}
              onSubmit={handleSubmit}
            >
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Name</label>
                  <input
                    className="form-control"
                    type="text"
                    value={employee?.name}
                    onChange={handleChange}
                    name="name"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email</label>
                  <input
                    className="form-control"
                    type="email"
                    name="email"
                    value={employee?.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-2">
                  <label className="form-label">Username</label>
                  <input
                    className="form-control"
                    name="username"
                    type="text"
                    onChange={handleChange}
                    value={employee?.username}
                  />
                </div>
                <div className="col-md-6 mb-2">
                  <label className="form-label">Password</label>
                  <input
                    className="form-control"
                    name="password"
                    value={employee?.password}
                    onChange={handleChange}
                    type="password"
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-2">
                  <label className="form-label">Role</label>
                  <select
                    className="form-select"
                    name="role"
                    value={employee?.role}
                    onChange={(e) => setEmployee({ ...employee!, role: e.target.value })}
                    required
                  >
                    <option value="">Select Role</option>
                    <option value="USER">USER</option>
                    <option value="EMPLOYEE_MANAGER">EMPLOYEE_MANAGER</option>
                    <option value="TEAM_LEADER">TEAM_LEADER</option>
                    <option value="PROJECT_MANAGER">PROJECT_MANAGER</option>
                  </select>
                </div>
                <div className="col-md-6 mb-2">
                  <label className="form-label">Position</label>
                  <input
                    className="form-control mb-2"
                    name="position"
                    value={employee?.position}
                    onChange={handleChange}
                    type="text"
                  />
                </div>
              </div>
              {role != "ROLE_USER" && role != "ROLE_PROJECT_MANAGER" && role != "ROLE_TEAM_LEADER" &&<div className="d-flex justify-content-end mt-3">
                <button
                  type="button"
                  className="btn btn-secondary me-2"
                  onClick={handleBack1}
                >
                  Back
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </div>}
            </form>
          </div>
        </div>
      )}
      {showPopupDelete && role != "ROLE_USER" && role != "ROLE_PROJECT_MANAGER" && role != "ROLE_TEAM_LEADER" &&(
        <div>
          <div
            className="delete-popup shadow rounded bg-white p-3"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              marginTop: "8px",
              minWidth: "200px",
              zIndex: 1100,
            }}
          >
            <p className="mb-2">Are you sure?</p>
            {role != "ROLE_USER" && role != "ROLE_PROJECT_MANAGER" && role != "ROLE_TEAM_LEADER" &&<div className="d-flex justify-content-end gap-2">
              <button className="btn btn-sm btn-secondary" onClick={() => setShowPopupDelete(false)}>No</button>
              <button className="btn btn-sm btn-danger" onClick={confirmDelete}>Yes</button>
            </div>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
