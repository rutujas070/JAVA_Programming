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
		Employee obj =new Employee(10,"Rutuja");
		obj.getData();
	}
}
