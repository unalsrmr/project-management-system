import React, { use, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
type TeamsProps = {
    role: string | null;
}
function Teams({ role }: TeamsProps) {
    const [teams, setTeams] = useState<Team[]>([]);
    const [team, setTeam] = useState<Team | null>(null);
    const [employeeTeams, setEmployeeTeams] = useState<EmployeeTeam[]>([]);
    const [allEmployees, setAllEmployees] = useState<Employee[]>([]);
    const [showTeamTable, setShowTable] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState<number | null>(null);
    const [showUpdate, setShowUpdate] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const navigate = useNavigate();
    const [showInactive, setshowInactive] = useState(false);
    const [id, setId] = useState(0);
    const [showRemove, setshowRemove] = useState(false);
    const handleInactive = (id: number) => {
        setshowInactive(true);
        setId(id);
    }
    const confirmInactive = () => {
        removeEmployeeFromTeam(id);
        setshowInactive(false);
    }
    const handleRemove = (id: number) => {
        setId(id);
        setshowRemove(true);
    }
    const confirmDeleteTeam = async () => {
        const token = localStorage.getItem("token");

        const res1 = await fetch(`http://localhost:9090/api/employeeTeam/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
        const response = await fetch("http://localhost:9090/api/employeeTeam", {
            headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setEmployeeTeams(data);
        setshowRemove(false);
    }
    const confirmDelete = async () => {
        if (!team) return;
        const token = localStorage.getItem("token");
        const res1 = await fetch(`http://localhost:9090/api/teams/${team.id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        })
        const response = await fetch("http://localhost:9090/api/teams", {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }

        const data = await response.json();
        setTeams(data);
        setShowDelete(false);
        setShowTable(false);
        navigate("/teams");
    }
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!team) return;
        setTeam({ ...team, [e.target.name]: e.target.value })
    }
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        const res1 = await fetch(`http://localhost:9090/api/teams/${team?.id}`,
            {
                method: "PATCH",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(team)
            }
        )
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
        const response = await fetch("http://localhost:9090/api/teams", {
            headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setTeams(data);
        handleBack();
        navigate("/teams");
    }
    const handleBack = () => {
        setShowUpdate(false);
        setShowTable(false);
    }
    const handleBack1 = () => {
        setShowUpdate(false);
    }
    const handleRowClick = (id: number) => {
        const token = localStorage.getItem("token");
        fetch(`http://localhost:9090/api/teams/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        )
            .then(response => response.json())
            .then(data => setTeam(data))
        setSelectedTeam(id);
        openShowMembers();
    };

    const openShowMembers = () => {
        setShowTable(true);
    };

    const closeShowMembers = () => {
        setShowTable(false);
    };

    // Seçili takımın üyeleri
    const teamMembers: EmployeeTeam[] = employeeTeams.filter(
        (et) => et.team.id === selectedTeam
    );

    // Aktifler en üstte, aynı tiptekiler startDate’e göre
    const sortedTeamMembers: EmployeeTeam[] = [...teamMembers].sort((a, b) => {
        if (a.active === b.active) {
            return (
                new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
            );
        }
        return a.active ? -1 : 1;
    });

    // Add employee to team
    const addEmployeeToTeam = async (employeeId: number) => {
        const token = localStorage.getItem("token");
        if (!selectedTeam) return;

        const res1 = await fetch(
            `http://localhost:9090/api/teams/${selectedTeam}/employees/${employeeId}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        if (!res1.ok) {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
        // Refresh employeeTeams data
        const response = await fetch("http://localhost:9090/api/employeeTeam", {
            headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setEmployeeTeams(data);

    };

    // Remove employee from team (Inactive yapılıyor)
    const removeEmployeeFromTeam = async (employeeTeamId: number) => {
        const token = localStorage.getItem("token");

        const res1 = await fetch(`http://localhost:9090/api/employeeTeam/${employeeTeamId}/inactive`, {
            method: "PATCH",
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
        // Refresh employeeTeams data
        const response = await fetch("http://localhost:9090/api/employeeTeam", {
            headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setEmployeeTeams(data);

    };

    // Get employees not in current team
    const getAvailableEmployees = () => {
        const activeEmployeeIds = teamMembers
            .filter(et => et.active)
            .map(et => et.employee.id);

        // tüm çalışanlardan aktif olmayanları + hiç eklenmemişleri getir
        return allEmployees.filter(emp =>
            !activeEmployeeIds.includes(emp.id)
        );
    };

    useEffect(() => {
        const token = localStorage.getItem("token");

        // Fetch teams
        fetch("http://localhost:9090/api/teams", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((response) => response.json())
            .then((data) => setTeams(data));

        // Fetch employeeTeams
        fetch("http://localhost:9090/api/employeeTeam", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((response) => response.json())
            .then((data) => setEmployeeTeams(data));

        // Fetch all employees
        fetch("http://localhost:9090/api/employees", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((response) => response.json())
            .then((data) => setAllEmployees(data));
    }, []);
    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
            <h2 style={{ textAlign: "center", color: "rgba(20, 139, 198, 1)" }}>Teams</h2>
            <table className="table table-hover" style={{ margin: "0 auto", maxWidth: "800px", width: "100%" }}>
                <thead className="table-primary">
                    <tr>
                        <th>#</th>
                        <th scope="col">Team Name</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((team, index) => (
                        <tr
                            key={team.id}
                            style={{ cursor: "pointer" }}
                            onClick={() => handleRowClick(team.id)}
                        >
                            <td>{index + 1}</td>
                            <td>
                                <strong>{team.name}</strong>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {showTeamTable && (
                <div
                    onClick={closeShowMembers}
                    className="popup-overlay"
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
                    }}
                >
                    <div
                        style={{
                            background: "white",
                            padding: "20px",
                            borderRadius: "10px",
                            width: "90vw",
                            maxWidth: "600px",
                            maxHeight: "80vh",
                            overflow: "auto",
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">Team Members</h5>
                            <button
                                className="btn btn-outline-secondary btn-sm"
                                onClick={closeShowMembers}
                            >
                                ✕
                            </button>
                        </div>

                        {/* Current Team Members */}
                        <div className="mb-4">
                            <h6>Current Members:</h6>
                            {sortedTeamMembers.length > 0 ? (
                                sortedTeamMembers.map((et: EmployeeTeam) => (
                                    <div
                                        key={et.id}
                                        className="d-flex justify-content-between align-items-center p-2 border-bottom"
                                    >
                                        <div>
                                            <strong>{et.employee.name}</strong>
                                            <br />
                                            <small className="text-muted">
                                                {et.employee.role} •{" "}
                                                {new Date(et.startDate).toLocaleDateString()}
                                                {et.endDate
                                                    ? ` - ${new Date(et.endDate).toLocaleDateString()}`
                                                    : " - Active"}
                                            </small>
                                            <br />
                                            <span
                                                className={`badge ${et.active ? "bg-success" : "bg-danger"
                                                    }`}
                                            >
                                                {et.active ? "Active" : "Inactive"}
                                            </span>
                                        </div>

                                        {et.active && role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_PROJECT_MANAGER" && (
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleInactive(et.id)}
                                            >
                                                ✕
                                            </button>
                                        )}
                                        {!et.active && role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_PROJECT_MANAGER" && (
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={()=>handleRemove(et.id)}
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="text-muted">No members in this team</p>
                            )}
                        </div>

                        {/* Add New Member */}
                        {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_PROJECT_MANAGER" && <div>
                            <h6>Add Member:</h6>
                            <select
                                className="form-select"
                                onChange={(e) => {
                                    if (e.target.value) {
                                        addEmployeeToTeam(parseInt(e.target.value));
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
                        {role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_PROJECT_MANAGER" && <div className="d-flex justify-content gap-3 mt-4">
                            <button type="button" className="btn btn-primary" onClick={() => setShowUpdate(true)}>Update</button>
                            <button type="button" className="btn btn-danger" onClick={() => setShowDelete(true)}>Delete</button>
                        </div>}
                    </div>
                </div>
            )}
            {showUpdate && role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_PROJECT_MANAGER" && (
                <div className="popup-overlay"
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
                            background: "white",
                            padding: "20px",
                            borderRadius: "10px",
                            width: "90vw",
                            maxWidth: "600px",
                            maxHeight: "80vh",
                            overflow: "auto",
                        }}>
                        <form onSubmit={handleSubmit}>
                            <div className="d-flex justify-content-between ">
                                <h4>Edit Teams</h4>
                                <button className="btn btn-outline-secondary btn-sm" type="button" onClick={handleBack1}>✕</button>
                            </div>
                            <div>
                                <label className="form-label">Name</label>
                                <input type="text" name="name" className="form-control" value={team?.name} onChange={handleChange}></input>
                            </div>
                            <div className="mt-3 d-flex gap-3">
                                <button type="submit" className="btn btn-primary">Send</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {showDelete && role != "ROLE_USER" && role != "ROLE_EMPLOYEE_MANAGER" && role != "ROLE_PROJECT_MANAGER" && (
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
                        <div className="d-flex justify-content-end gap-2">
                            <button className="btn btn-sm btn-secondary" onClick={() => setShowDelete(false)}>No</button>
                            <button className="btn btn-sm btn-danger" onClick={confirmDelete}>Yes</button>
                        </div>
                    </div>
                </div>
            )}
            {showInactive && (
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
                        <div className="d-flex justify-content-end gap-2">
                            <button className="btn btn-sm btn-secondary" onClick={() => setshowInactive(false)}>No</button>
                            <button className="btn btn-sm btn-danger" onClick={confirmInactive}>Yes</button>
                        </div>
                    </div>
                </div>
            )}
            {showRemove&&(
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
                        <div className="d-flex justify-content-end gap-2">
                            <button className="btn btn-sm btn-secondary" onClick={() => setshowRemove(false)}>No</button>
                            <button className="btn btn-sm btn-danger" onClick={confirmDeleteTeam}>Yes</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Teams;
