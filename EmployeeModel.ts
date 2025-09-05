console.log("hello world");
console.log("coding gurus "+ "time for the fun");
let found: boolean =true;
let grade: number = 88.6;
let firstName: string = "Anup";
let lastName: string = "Kumar";
console.log(found);
console.log("The grade is "+ grade);
console.log("Hi "+ firstName+ " "+ lastName);
console.log(`Hi ${firstName} ${lastName}`); //ters tırnak kullan

for(let i=0;i<5;i++){
    console.log(i);
}
let Sports: string[] = ["golf","masd","adasd"];

for(let a of Sports){ //for each loop
    console.log(a);
}

export class Customer{
    private firstName:string;
    private lastName: string;
    constructor(theFirst:string,theLast:string){
        this.firstName = theFirst;
        this.lastName = theLast;
    }
    public getFirstName():string{
        return this.firstName;
    }
    public getLastName():string{
        return this.lastName;
    }
    public setFirstName(theName:string):void{
        this.firstName = theName;
    }
    public setLastName(theLast:string):void{
        this.lastName = theLast;
    }
}




