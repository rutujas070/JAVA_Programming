class Demo{
	void fun(){
		System.out.println("In fun");
	}
	public static void main(String[] args){
		Demo obj=new Demo();
		obj=null;
		try{
			obj.fun();
		}catch(ArithmeticException ae){
			System.out.println("Arithmatic exception");
		}catch(Exception obj){
			System.out.println("Excepstion ");
		}catch(NullpointerException obj1){ //Error Eception made sagla aaly so nullpointexception chi garaj nahiy tri lihily
			System.out.println("Nullpoint Exception");
		}
	}
}
