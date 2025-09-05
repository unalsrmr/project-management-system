class Project{
    id:number;
    deadline:Date;
    description:string;
    status:boolean;
    title:string;
    employees:Employee[]
    constructor(id:number,deadline:Date,descrpiton:string,status:boolean,title:string,employees:Employee[]){
        this.id = id;
        this.deadline = deadline;
        this.description = descrpiton;
        this.status = status;
        this.title = title;
        this.employees = employees;
    }
}
