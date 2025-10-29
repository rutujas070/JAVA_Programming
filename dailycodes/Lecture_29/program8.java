class Employee{
        int empId;
        String empName;

        Employee(int empId, String empName){
                this.empId=empId;
                this.empName=empName;
        }
        void getData(){
                System.out.println(empId);
                System.out.println(empName);
        }
}

class Demo{
        public static void main(String[] args){
                Employee obj =new Employee();	//Error 
                obj.getData();
        }
} 

	/* 	required: int,String
  		found: no arguments
  		reason: actual and formal argument lists differ in length*/
