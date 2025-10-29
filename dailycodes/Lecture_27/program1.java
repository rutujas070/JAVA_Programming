class Demo1{
	static int y=20;
	
	static{
		System.out.println("In Static Block1");
	}
	static void fun(){
		System.out.println("In Static method");
	}
	{
		System.out.println("In Non Static Block1");
	}
	void run(){
		System.out.println("In Non Static method");
	}
	Demo1(){
		System.out.println("In Demo1 constructor");
	}
	public static void main(String[] args){
		System.out.println("In Main");
	}
	{
                System.out.println("In Non Static Block2");
        }
	static{
                System.out.println("In Static Block2");
        }
}
