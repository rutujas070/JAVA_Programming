class Outer{
	class Inner{
		void dispInner(){
			System.out.println("In Inner Method");
		}
	}
	void dispOuter(){
		System.out.println("In Outer Method");
	}
}
class Client{
	public static void main(String[] args){
		Outer outObj=new Outer();
		Outer.Inner obj=outObj.new Inner();

		//outObj.dispInner(); Error 
		outObj.dispOuter();

		obj.dispInner();
		//obj.dispOuter();  Error
	}
}

