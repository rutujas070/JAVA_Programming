class Demo1{
        int empId;
        String empName;

        void empInfo(int empId,String empName){
		empId=empId;
		empName=empName;

		System.out.println(empId);	//this is local So, //11
		System.out.println(empName);    //Sham

		System.out.println(this.empId);		//this are instance so 	//0
		System.out.println(this.empName);	//null

		this.empId=empId;
		this.empName=empName;			//we assign value of local variable to instance vaiable

		System.out.println(this.empId);		//11
		System.out.println(this.empName);	//Sham
	}
}
class Demo2{
        public static void main(String[] args){
                Demo1 obj=new Demo1();
                obj.empInfo(11,"Sham");
        }
}
