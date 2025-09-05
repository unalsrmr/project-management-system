class Employee {
    id: number;
    name: string;
    email: string;
    position: string;
    username: string;
    password: string;
    role: string;
    projects:Project[];
    constructor(id: number, name: string, email: string, position: string, username: string, password: string, role: string,projects:Project[]) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.position = position;
        this.username = username;
        this.password = password;
        this.role = role;
        this.projects = projects;
    }
}