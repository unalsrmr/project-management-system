import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
type NewProjectProps={
    role:string|null;
}
function NewProject({role}:NewProjectProps) {
    const [form, setForm] = useState({
        title: "",
        description: "",
        status: false,
        deadline: ""
    });
    const navigate = useNavigate();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, type, value, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    };
    const handleSubmit = async (e: React.FormEvent) => {
        const token = localStorage.getItem("token");
        e.preventDefault();
        const response = await fetch("http://localhost:9090/api/project", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify(form)
        });
        if (response.ok) {
            navigate("/projects");
        }
        else {
            toast.error("You don't have authority!", {
                position: "top-right",
                autoClose: 3000,
            });
        }

    };
    if(role!="ROLE_ADMIN"&&role!="ROLE_PROJECT_MANAGER")
        return(
            <div className="text-center" style={{flexDirection:"column",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <h2>You dont have authority..!</h2>
            </div>
        )
    return (
        <div className="container">
            <h4 className="" style={{ textAlign: "center" }}>Add New Project</h4>
            <form onSubmit={handleSubmit} style={{ maxWidth: "500px", margin: "auto", padding: "30px", background: "#ffff" }}>
                <label className="form-label">Title</label>
                <input name="title" type="text" className="form-control mb-2" required value={form.title} onChange={handleChange}></input>

                <label className="form-label">Description</label>
                <input name="description" type="text" className="form-control mb-2" required value={form.description} onChange={handleChange}></input>

                <label className="form-label">DeadLine</label>
                <input name="deadline" type="date" className="form-control mb-2" required value={form.deadline} onChange={handleChange}></input>

                <label className="form-label me-4">Status</label>
                <input className="form-check-input me-4" type="checkbox" name="status" checked={form.status} onChange={handleChange}></input>
                <button type="button" className="btn btn-secondary me-3" onClick={() => navigate("/projects")}>Back</button>
                <button type="submit" className="btn btn-primary">Send</button>
            </form>

        </div>
    )
}
export default NewProject