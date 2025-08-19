
// 1. UNION --> u cant do this in the interface
type sumInput = string | number ;

// 2. INTERSECTION --> having both

type Employee ={
    name:string,
    startDate:Date;
}

type Manager ={
    name:string,
    department:string
}

type TeamLead = Employee & Manager

const teameLead: TeamLead ={
    name:"moahmmed",
    startDate:new Date(),
    department:"Software dev"
}