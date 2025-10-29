interface AInter{
	int x=10;
	void fun();
}

interface BInter{
	void run();
}


class Demo implements AInter,BInter{
	int x=20;
	public void fun(){
		System.out.println("In Demo-fun");
		System.out.println(x);
	}
	
	public void run(){
		int x=30;
		System.out.println(x);
		System.out.println("In Demo-run");
	}	

}
class Client{
	public static void main(String[] args){
		Demo obj=new Demo();
		obj.fun();
		obj.run();
		System.out.println(AInter.x);
		System.out.println(obj.x);

	}
}

