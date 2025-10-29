class pro1{
	int x=10;
	static int y=20;

	void fun(){
		System.out.println(x);
	}
	static void run(){
		System.out.println(y);
	}
	public static void main(String[] args){
		pro1 obj=new pro1();
		
		obj.fun();
		run();
	}
}	
