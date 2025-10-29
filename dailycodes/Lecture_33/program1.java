class Demo{
	private int x=10;
	Demo(){
		System.out.println("Int Demo");
		System.out.println(x);
	}
}
class Child extends Demo{
	Child(){
		System.out.println("In Child");
		System.out.println(x);	//Error to x because privat
	}
}

class client{
	static public void main(String[] args){
		Demo obj=new Demo();
		System.out.println(obj.x);	//Error x is privat

		Child obj1=new Child();
	}
}

