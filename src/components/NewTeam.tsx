import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
type NewTeam={
    role:string|null;
}
function NewTeam({role}:NewTeam) {
    const [form, setForm] = useState({
        name: ""
    });
    const navigate = useNavigate();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e: React.FormEvent) => {
        const token = localStorage.getItem("token");
        e.preventDefault();
        const response = await fetch("http://localhost:9090/api/teams", {
            method: "POST",
            headers: {
                "Content-Type": "application/json", Authorization: `Bearer ${token}`,

            },
            body: JSON.stringify(form)
        })
        if (response.ok) {
            navigate("/teams");
        }
        else {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
    }
    if (role != "ROLE_ADMIN" && role != "ROLE_TEAM_LEADER")
        return (
            <div className="text-center" style={{ flexDirection: "column", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <h2>You dont have authority..!</h2>
            </div>
        )
    return (
        <div className="row mt-2">
            <h4 className="" style={{ textAlign: "center" }}>Add New Team</h4>
            <form onSubmit={handleSubmit} style={{ maxWidth: "500px", margin: "auto", padding: "30px", background: "#ffff" }}>
                <label className="form-label">Name</label>
                <input name="name" className="form-control mb-2" required type="text" value={form.name} onChange={handleChange}></input>
                <button type="button" className="btn btn-secondary me-3" onClick={() => navigate("/teams")}>Back</button>
                <button type="submit" className="btn btn-primary">Send</button>
            </form>
        </div>
    )
}

export default NewTeam;
