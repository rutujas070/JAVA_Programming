class Outer{
	void fun(){
		static int x=10;	//Error static to non static
	}
	class Inner{
		int x=10;
		static int y=20;	//Error static non static made nahi chalnar karan Outer cha obj asla tarch inner cha obj yeto 
		void run(){
			System.out.println(x);
			System.out.println(y);
		}
	}
	public static void main(String[] args){
		Outer outObj=new Outer();

		Inner obj=outObj.new Inner();
	}
}
