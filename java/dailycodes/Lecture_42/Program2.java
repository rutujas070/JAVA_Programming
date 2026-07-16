class Outer{
	class Inner1{
		void dispInner1(){
			System.out.println("In dispInner1");
		}
		class Inner2{
			void dispInner2(){
				System.out.println("In dispInner2");
			}
		}
	}
}
class Client{
	public static void main(String[] args){
		Outer outObj=new Outer();

		Outer.Inner1 in1Obj=outObj.new Inner1();

		Outer.Inner1.Inner2 in2Obj=in1Obj.new Inner2();
		
		in1Obj.dispInner1();

		in2Obj.dispInner2();
	}
}
