import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

type NavbarProps = {
    onLogout: () => void;
    username: string | null;
    role: string | null;
}

function Navbar({ onLogout, username, role }: NavbarProps) {
    const navigate = useNavigate();
    const handleLogoutClick = () => {
        onLogout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <a className="navbar-brand" href="/"><h2>Huawei</h2></a>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                    <li className="nav-item active">
                        <a className="nav-link" href="/projects">Projects</a>
                    </li>
                    <li className="nav-item">
                        <a href="/teams" className="nav-link">Teams</a>
                    </li>
                    <li className="nav-item">
                        <a href="/employees" className="nav-link">Employees</a>
                    </li>
                    {role!="ROLE_USER"&&
                    <div className="collapse navbar-collapse" id="navbarNav">
                        {(role=="ROLE_PROJECT_MANAGER"||role=="ROLE_ADMIN")&&<li className="nav-item">
                            <a className="nav-link" href="/newProject">New Project</a>
                        </li>}
                        {(role=="ROLE_TEAM_LEADER"||role=="ROLE_ADMIN")&&<li className="nav-item">
                            <a className="nav-link" href="/newTeam">New Team</a>
                        </li>}
                        {(role=="ROLE_EMPLOYEE_MANAGER"||role=="ROLE_ADMIN")&&<li className="nav-item">
                            <a className="nav-link" href="/newEmployee">New Employee</a>
                        </li>}
                    </div>}

                </ul>
                <div className="ms-auto me-3">
                    <span className="badge bg-dark">Welcome, <strong className="text-light">{username}</strong> </span>
                    {role && (
                        <span className="ms-2 badge bg-primary me-2">
                            {role.replace("ROLE_", "")}
                        </span>
                    )}
                    <button className="badge btn btn-sm btn-outline-light bg-danger" onClick={handleLogoutClick}>Log Out</button>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
