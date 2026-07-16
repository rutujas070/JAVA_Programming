class Demo1{
	
	int X;

	void fun(){
		int y;
		
		//System.out.println("Local y: "+y);	//Error: variable y must initialize

		System.out.println("Instance x: "+X);	//0
	}

}

class Demo2{
	public static void main(String[] args){
		Demo1 obj1=new Demo1();
		obj1.fun();
	}
}
