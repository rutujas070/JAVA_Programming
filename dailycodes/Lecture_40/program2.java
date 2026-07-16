class Demo{
	static void fun(){
		System.out.println("In Demo-fun ");
	}

	void run(){
		System.out.println("In Demo-run ");
	}
}
class Child extends Demo{
	static void fun(){
		System.out.println("In Child-fun ");
	}

	void run(){
		System.out.println("In Child-run");
	}

}
class Client{
	public static void main(String[] args){
		Demo obj=new Demo();
		Child obj1=new Child();
		Demo obj2=new Child();
		obj.fun();
		obj1.fun();
		obj2.fun();
		obj2.run();
	}
}

