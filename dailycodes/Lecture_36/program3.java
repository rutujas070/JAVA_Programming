class Demo{
	void fun(){
		System.out.println("In Demo");
	}
}
class Child extends Demo{
	void fun(int x){
		System.out.println("In child");
	}
}
class Client{
	public static void main(String[] args){
		Child obj=new Child();

		obj.fun(10);	//In child
		obj.fun();	//In Demo

	}
}

