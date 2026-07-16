class Outer{
	int x=10;
	static int y=20;
	class Inner{
		int x=30;
		void dispInner(){
			System.out.println(x);
			System.out.println(y);
			System.out.println(Outer.this.x);
		}
	}
	public static void main(String[] args){
		Outer outObj=new Outer();

		Inner inObj=outObj.new Inner();

		inObj.dispInner();
	}
}
