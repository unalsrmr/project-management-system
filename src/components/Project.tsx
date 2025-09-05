import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
type ProjectProps = {
    role: string | null;
}
function Project({ role }: ProjectProps) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [project, setProject] = useState<Project | null>(null)
    const [showModal, setShowModal] = useState(false);
    const [showModalDelete, setShowModalDelete] = useState(false);
    const [showModalUpdate, setShowModalUpdate] = useState(false);
    const deleteBtnRef = useRef<HTMLButtonElement | null>(null);
    const [allEmployees, setAllEmployees] = useState<Employee[]>([]);
    const [showEmployees, setShowEmployees] = useState(false);
    const [showRemove, setShowRemove] = useState(false);
    const [id,setId] = useState(0);
    const handleRemove = (id:number) => {
        setShowRemove(true);
        setId(id);
    }
    const confirmRemove=()=>{
        setShowRemove(false);
        removeEmployeeFromProject(id)
    }
    const getAvailableEmployees = () => {
        if (!project || !project.employees) return allEmployees;
        const projectEmployeeIds = project.employees.map(emp => emp.id);
        return allEmployees.filter(emp => !projectEmployeeIds.includes(emp.id));
    };
    const addEmployeeToProject = async (employeeId: number) => {
        const token = localStorage.getItem("token");
        if (!project) return;


        const res1 = await fetch(`http://localhost:9090/api/project/${project.id}/employees/${employeeId}`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });

        }
        // Refresh project data
        const response = await fetch(`http://localhost:9090/api/project/${project.id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const updatedProject = await response.json();
        setProject(updatedProject);

    };

    const removeEmployeeFromProject = async (employeeId: number) => {
        const token = localStorage.getItem("token");
        if (!project) return;

        const res1 = await fetch(`http://localhost:9090/api/project/${project.id}/employees/${employeeId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
        // Refresh project data
        const response = await fetch(`http://localhost:9090/api/project/${project.id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const updatedProject = await response.json();
        setProject(updatedProject);

    };
    useEffect(() => {
        const token = localStorage.getItem("token"); // localStorage’dan token al
        fetch("http://localhost:9090/api/project", {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`, // token header’a ekleniyor
            },
        })
            .then(response => response.json())
            .then(data => setProjects(data))
        fetch("http://localhost:9090/api/employees", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(response => response.json())
            .then(data => setAllEmployees(data));
    }, []);
    const navigate = useNavigate();
    const cancelDelete = () => {
        setShowModalDelete(false);
    }
    const handleDeleteClick = () => {
        setShowModalDelete(true);
    }
    const handleUpdate = async () => {
        setShowModal(false);
        setShowModalUpdate(true);
    }
    const confirmDelete = async () => {
        const token = localStorage.getItem("token");
        if (!project) return;
        const res1 = await fetch(`http://localhost:9090/api/project/${project.id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`, // token header’a ekleniyor
            },
        });
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
        const response = await fetch(`http://localhost:9090/api/project`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();
        setProjects(data);
        setShowModal(false);
        setShowModalDelete(false);
        navigate("/projects");
    }
    const handleSubmit = async (e: React.FormEvent) => {
        const token = localStorage.getItem("token");
        e.preventDefault();
        const res1 = await fetch(`http://localhost:9090/api/project/${project?.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, },
            body: JSON.stringify(project)
        });
        const response = await fetch(`http://localhost:9090/api/project`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
        const data = await response.json();
        setProjects(data);
        setShowModalUpdate(false);
        navigate("/projects");
    }
    const handleBack = () => {
        setShowModal(false);
        setShowModalUpdate(false);
        setShowModalDelete(false);
        setShowEmployees(false);
    }
    const handleBack1 = () => {
        setShowModal(true);
        setShowModalUpdate(false);
    }
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!project) return;
        const { name, type, value, checked } = event.target;
        setProject({ ...project, [name]: type === "checkbox" ? checked : value });
    };
    const handleRowClick = (id: number) => {
        const token = localStorage.getItem("token");
        fetch(`http://localhost:9090/api/project/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(response => response.json())
            .then(data => setProject(data));
        setShowModal(true);
    }

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }} >
            <h2 style={{ textAlign: "center", color: "rgba(20, 139, 198, 1)" }}>Projects</h2>
            <table className="table table-hover" style={{ margin: "0 auto", maxWidth: "800px", width: "100%" }}>
                <thead className="table-primary">
                    <tr>
                        <th>#</th>
                        <th scope="row">Title</th>
                        <th>Description</th>
                        <th>DeadLine</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((task, index) => (
                        <tr key={task.id} style={{ cursor: "pointer" }} onClick={() => handleRowClick(task.id)}>
                            <td>{index + 1}</td>
                            <td><strong>{task.title}</strong></td>
                            <td>{task.description}</td>
                            <td>{new Date(task.deadline).toLocaleDateString()}</td>
                            <td>{task.status ? "✅" : "❌"}</td>
                            <td onClick={(e) => e.stopPropagation()}></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {showModal && project && (
                <div onClick={handleBack}
                    className="popup-overlay"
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
                    <div onClick={(e) => e.stopPropagation()}
                        className="popup-content bg-white rounded shadow p-4"
                        style={{ minWidth: "500px", maxWidth: "800px" }}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h4>
                                <span>
                                    <b style={{ color: "rgba(0, 128, 128, 0.8)" }}>{project.title}</b> Details
                                </span>
                            </h4>
                            <button className="btn btn-outline-secondary btn-sm" onClick={handleBack}>✕</button>
                        </div>


                        <div className="col">
                            <div className="card-body">
                                <div className="mb-2">
                                    <small className="text-muted">Title</small>
                                    <div className="fw-bold">{project.title}</div>
                                </div>
                                <div className="mb-2">
                                    <small className="text-muted">Description</small>
                                    <div className="fw-bold">{project.description}</div>
                                </div>
                                <div className="mb-2">
                                    <small className="text-dark">Status</small>
                                    <div className="fw-bold">{project.status ? "✅" : "❌"}</div>
                                </div>
                                <div className="mb-2">
                                    <small className="text-muted">Deadline</small>
                                    <div className="fw-bold">{new Date(project.deadline).toLocaleDateString()}</div>
                                </div>
                            </div>
                        </div>
                        {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" &&
                            <div className="d-flex justify-content gap-3 position-relative">
                                <button className="btn btn-primary" onClick={() => handleUpdate()}>Update</button>
                                <button
                                    className="btn btn-danger"
                                    ref={deleteBtnRef}
                                    onClick={handleDeleteClick}
                                >
                                    Delete
                                </button>
                                <button className="btn btn-secondary" onClick={() => setShowEmployees(true)}>Manage Team</button>
                            </div>}
                        {(role == "ROLE_USER" || role == "ROLE_TEAM_LEADER" || role == "ROLE_EMPLOYEE_MANAGER") &&
                            <div>
                                <button className="btn btn-secondary" onClick={() => setShowEmployees(true)}>Members</button>
                            </div>
                        }
                    </div>
                    {showModalDelete && role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" && (
                        <div
                            onClick={(e) => e.stopPropagation()}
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
                            {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" &&
                                <div className="d-flex justify-content-end gap-2">
                                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => cancelDelete()}>No</button>
                                    <button type="button" className="btn btn-sm btn-danger" onClick={() => confirmDelete()}>Yes</button>
                                </div>}
                        </div>
                    )}
                </div>
            )}
            {showModalUpdate && role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" && (
                <div
                    onClick={handleBack}
                    className="modal-header"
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
                    <div onClick={(e) => e.stopPropagation()}
                        style={{
                            background: "#fff",
                            padding: "30px",
                            borderRadius: "10px",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                        }}>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4>Edit Projects</h4>
                            <button className="btn btn-outline-secondary btn-sm" onClick={handleBack}>✕</button>
                        </div>

                        <form style={{ minWidth: "450px", maxWidth: "650px" }} onSubmit={handleSubmit}>
                            <label className="form-label">Title</label>
                            <input className="form-control mb-2"
                                value={project?.title}
                                name="title"
                                onChange={handleChange}
                                type="text"></input>
                            <label className="form-label">Description</label>
                            <input className="form-control mb-2"
                                value={project?.description}
                                name="description"
                                onChange={handleChange}
                                type="text"></input>
                            <label className="form-label">DeadLine</label>
                            <input className="form-control mb-2"
                                value={project?.deadline ? new Date(project.deadline).toISOString().split("T")[0] : ""}
                                name="deadline"
                                onChange={handleChange}
                                type="date"></input>
                            <label className="form-label me-2">Status</label>
                            <input className="form-check-input me-4"
                                checked={project?.status}
                                name="status"
                                type="checkbox"
                                onChange={handleChange}></input>
                            {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" &&
                                <div >
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => handleBack1()}>Back</button>
                                    <button type="submit" className="btn btn-primary">Submit</button>
                                </div>}
                        </form>
                    </div>
                </div>
            )}
            {showEmployees && project && (
                <div onClick={handleBack}
                    className="popup-overlay"
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        zIndex: 1000,
                    }}>
                    <div onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded shadow p-4"
                        style={{
                            width: "90vw",
                            maxWidth: "500px",
                            maxHeight: "70vh",
                            overflow: "auto"
                        }}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5>Project Team</h5>
                            <button className="btn btn-outline-secondary btn-sm" onClick={handleBack}>✕</button>
                        </div>

                        {/* Current Team Members */}
                        <div className="mb-4">
                            <h6>Project Members:</h6>
                            {project.employees && project.employees.length > 0 ? (
                                project.employees.map((employee) => (
                                    <div key={employee.id} className="d-flex justify-content-between align-items-center p-2 border-bottom">
                                        <div>
                                            <span>{employee.name}</span>
                                            <br />
                                            <small className="text-muted">
                                                {employee.role}
                                            </small>
                                        </div>
                                        {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" && <div>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={()=>handleRemove(employee.id)}
                                            >
                                                ✕
                                            </button>
                                        </div>}

                                    </div>
                                ))
                            ) : (
                                <p className="text-muted">No employees assigned</p>
                            )}
                        </div>

                        {/* Add New Employee */}
                        {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" && <div>
                            <h6>Add Employee:</h6>
                            <select
                                className="form-select"
                                onChange={(e) => {
                                    if (e.target.value) {
                                        addEmployeeToProject(parseInt(e.target.value));
                                        e.target.value = "";
                                    }
                                }}
                            >
                                <option value="">Select employee to add...</option>
                                {getAvailableEmployees().map((employee) => (
                                    <option key={employee.id} value={employee.id}>
                                        {employee.name} - {employee.position}
                                    </option>
                                ))}
                            </select>
                        </div>}
                    </div>
                </div>
            )}
            {showRemove &&
                <div
                    onClick={(e) => e.stopPropagation()}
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
                    {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_TEAM_LEADER" &&
                        <div className="d-flex justify-content-end gap-2">
                            <button type="button" className="btn btn-sm btn-secondary" onClick={()=>setShowRemove(false)}>No</button>
                            <button type="button" className="btn btn-sm btn-danger" onClick={confirmRemove}>Yes</button>
                        </div>}
                </div>
            }
        </div>
    );
}

export default Project;
