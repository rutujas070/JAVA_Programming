interface AInter{
	static void run(){
		System.out.println("In run-A");
	}
}

interface BInter{
	static void run(){
		System.out.println("In run-B");
	}
}

class Demo implements AInter,BInter{
	void run(){
		System.out.println("In run-Demo");
	}
}

class Client{
	public static void main(String[] args){
		Demo obj=new Demo();
		obj.run();
		AInter.run();

	}
}
