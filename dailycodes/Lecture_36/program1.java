class Demo{
	int fun(int x){
		System.out.println("Int");
		return 10;
	}

	void fun(int x){
		System.out.println("Void");
	}
}

class Client{
	public static void main(String[] args){
		Demo obj=new Demo();
		//obj.fun(10);		Error -- method fun(int) is already defined in class Demo
	}
}

