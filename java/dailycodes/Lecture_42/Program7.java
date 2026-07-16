class Outer{
	static  int x=10;
	int y=20;
	static class Inner{
		void disp(){               //non static method Allow
			System.out.println(x);
			System.out.println(y);          //error non static variable
		}
	}
}

class Client{
	public static void main(String[] args){
		Outer.Inner obj=new Outer.Inner();
		obj.disp();
	}
}
