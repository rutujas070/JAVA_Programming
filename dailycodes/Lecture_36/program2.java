class Parent{
	Parent(){
		System.out.println("Parent Constructor");
	}

	void career(){
		System.out.println("Doctor/Engin");
	}
	void marry(){
		System.out.println("Alia Bhat");
	}
}

class Child extends Parent{
	Child(){
		System.out.println("Child Constroctor");
	}

	void run(){
		System.out.println("In Run");
	}
	void marry(){
		System.out.println("Disha patni");
	}
}

class Client{
	public static void main(String[] args){
		Parent Pobj=new Parent();
		Pobj.career();
		Pobj.marry();

		Child Cobj=new Child();
		Cobj.run();
		Cobj.marry();

		Parent obj=new Child();
		obj.career();
		obj.marry();
		//obj.run();	Error -- because refrance parent cha aahe so only parent cha method run hotat
	}
}
