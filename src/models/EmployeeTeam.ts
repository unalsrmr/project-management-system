class EmployeeTeam{
    id:number;
    employee:Employee;
    team:Team;
    role:string;
    startDate:Date;
    endDate:Date|null;
    active:boolean;
    constructor(id:number,employee:Employee,team:Team,role:string,startDate:Date,endDate:Date,active:boolean){
        this.id = id;
        this.employee = employee;
        this.team = team;
        this.role = role;
        this.startDate = startDate;
        this.endDate = endDate;
        this.active = active;
    }
}