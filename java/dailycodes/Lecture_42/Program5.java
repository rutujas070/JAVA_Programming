//Method local-Innerclass

class Outer{
	void disp1(){
		System.out.println("disp1-method");

		class Inner{
			void disp(){
				System.out.println("disp1-Inner");
			}
		}
		Inner obj=new Inner();
		obj.disp();
	}
	void disp2(){
		System.out.println("disp2-method");

		class Inner
		{
			void disp(){
				System.out.println("disp2-Inner");
			}
		}
		Inner obj=new Inner();
		obj.disp();
	}

	public static void main(String[] args){
		Outer obj1=new Outer();
		obj1.disp1();
		obj1.disp2();
	}
}

