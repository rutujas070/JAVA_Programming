class Demo1{
	int empId;
	String empName;

	void empInfo(){
		System.out.println(empId);		//0
		System.out.println(empName);		//null
	}
}

class Demo2{
	public static void main(String[] args){
		Demo1 obj=new Demo1();
		obj.empInfo();
	}
}

	//null and 0 because object creae kely pan instance variable la value assign nahi keliy So, default 0 ani null geto
