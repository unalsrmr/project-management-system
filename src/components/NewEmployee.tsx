// import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
type NewEmployeeProps={
    role:string|null;
}
function NewEmployee({role}:NewEmployeeProps) {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        position: "",
        username: "",
        password: "",
        role: ""
    });
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e: React.FormEvent) => {
        const token = localStorage.getItem("token");
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:9090/api/employees", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, },
                body: JSON.stringify(form)
            });
            if (response.ok) {
                navigate("/employees");
            } else {
                toast.error("You don't have authority!", {
                    position: "top-right",
                    autoClose: 3000,
                });
            }
        } catch (error) {
            console.error("Fetch error:", error);
            alert("Sunucuya ulaşılamıyor!");
        }
    };
    if(role!="ROLE_ADMIN"&&role!="ROLE_EMPLOYEE_MANAGER")
        return(
            <div className="text-center" style={{flexDirection:"column",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <h2>You dont have authority..!</h2>
            </div>
        )
    return (
        <div className="row mt-2">
            <h4 className="" style={{ textAlign: "center" }}>Add New Employee</h4>
            <form onSubmit={handleSubmit} style={{ maxWidth: "500px", margin: "auto", padding: "30px", background: "#ffff" }}>
                <label className="form-label">Name</label>
                <input name="name" type="text" className="form-control mb-2 " required value={form.name} onChange={handleChange}></input>

                <label className="form-label">Email</label>
                <input name="email" type="email" className="form-control mb-2" required value={form.email} onChange={handleChange}></input>

                <label className="form-label">Position</label>
                <input name="position" type="text" className="form-control mb-2" required value={form.position} onChange={handleChange}></input>

                <label className="form-label">Username</label>
                <input name="username" type="text" className="form-control mb-2" required value={form.username} onChange={handleChange}></input>

                <label className="form-label">Password</label>
                <input name="password" type="password" className="form-control mb-2" required value={form.password} onChange={handleChange}></input>

                <label className="form-label">Role</label>
                <select
                    className="form-select"
                    name="role"
                    value={form.role}
                    onChange={(e) => setForm({ ...form!, role: e.target.value })}
                    required
                >
                    <option value="">Select Role</option>
                    <option value="USER">USER</option>
                    <option value="EMPLOYEE_MANAGER">EMPLOYEE_MANAGER</option>
                    <option value="TEAM_LEADER">TEAM_LEADER</option>
                    <option value="PROJECT_MANAGER">PROJECT_MANAGER</option>
                </select>

                <button type="button" className="btn btn-secondary me-3" onClick={() => navigate("/employees")}>Back</button>
                <button type="submit" className="btn btn-primary">Send</button>
            </form>
        </div>
    )
}

export default NewEmployee