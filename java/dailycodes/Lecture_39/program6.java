class Demo{
	final void fun(){
		System.out.println("In fun-static");
	}
	void run(){
		System.out.println("In run");
	}
}
class Child extends Demo{

}

class Client{
	public static void main(String[] args){
		//Demo.fun();
		//Child.fun();
		Child obj=new Child();
		obj.fun();
	}
}


